package com.codereader.dsh_approve

import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.net.HttpURLConnection
import java.net.URL

object ApproveClient {
    fun decide(host: String, token: String, id: String, allow: Boolean): Boolean {
        val url = URL("${host.trimEnd('/')}/decide")
        val body = JSONObject()
            .put("id", id)
            .put("outcome", if (allow) "allowed-once" else "rejected")
            .toString()
        val conn = (url.openConnection() as HttpURLConnection).apply {
            requestMethod = "POST"
            connectTimeout = 8000
            readTimeout = 8000
            doOutput = true
            setRequestProperty("Authorization", "Bearer $token")
            setRequestProperty("Content-Type", "application/json; charset=utf-8")
        }
        return try {
            conn.outputStream.use { it.write(body.toByteArray()) }
            conn.responseCode in 200..299
        } finally {
            conn.disconnect()
        }
    }

    fun openEvents(host: String, token: String): HttpURLConnection {
        val url = URL("${host.trimEnd('/')}/events?token=${java.net.URLEncoder.encode(token, "UTF-8")}")
        return (url.openConnection() as HttpURLConnection).apply {
            requestMethod = "GET"
            connectTimeout = 8000
            // 服务端每 15 秒写一次 ping。静默丢连接时没有 RST，readLine 会一直堵着。
            // 45 秒收不到任何字节就超时，交给外层重连。
            readTimeout = 45_000
            setRequestProperty("Authorization", "Bearer $token")
            setRequestProperty("Accept", "text/event-stream")
        }
    }

    fun readSse(conn: HttpURLConnection): BufferedReader {
        return BufferedReader(InputStreamReader(conn.inputStream, Charsets.UTF_8))
    }

    fun parseCard(json: JSONObject): ApprovalCard {
        return ApprovalCard(
            id = json.optString("id"),
            toolName = json.optString("toolName"),
            reason = json.optString("reason"),
            command = json.optString("command"),
            summary = json.optString("summary"),
            cwd = json.optString("cwd"),
        )
    }
}
