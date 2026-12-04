package com.codereader.dsh_approve

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import org.json.JSONObject
import java.net.HttpURLConnection

class ApprovalWatchService : Service() {
    @Volatile private var running = false
    private var worker: Thread? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val host = intent?.getStringExtra(EXTRA_HOST) ?: prefs().getString(EXTRA_HOST, "").orEmpty()
        val token = intent?.getStringExtra(EXTRA_TOKEN) ?: prefs().getString(EXTRA_TOKEN, "").orEmpty()
        if (host.isBlank() || token.isBlank()) {
            stopSelf()
            return START_NOT_STICKY
        }
        prefs().edit().putString(EXTRA_HOST, host).putString(EXTRA_TOKEN, token).apply()
        startForegroundNotice()
        startWatch(host, token)
        return START_STICKY
    }

    override fun onDestroy() {
        running = false
        worker?.interrupt()
        OverlayController.hide(this)
        super.onDestroy()
    }

    private fun startForegroundNotice() {
        val manager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            manager.createNotificationChannel(NotificationChannel(CHANNEL_STATUS, "连接状态", NotificationManager.IMPORTANCE_LOW))
            manager.createNotificationChannel(NotificationChannel(CHANNEL_APPROVE, "命令批准", NotificationManager.IMPORTANCE_HIGH))
        }
        val notification = NotificationCompat.Builder(this, CHANNEL_STATUS)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("DSH 批准")
            .setContentText("正在监听电脑上的待批准命令")
            .setOngoing(true)
            .build()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(1, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC)
        } else {
            startForeground(1, notification)
        }
    }

    private fun startWatch(host: String, token: String) {
        if (running) return
        running = true
        worker = Thread {
            while (running) {
                var conn: HttpURLConnection? = null
                try {
                    conn = ApproveClient.openEvents(host, token)
                    val reader = ApproveClient.readSse(conn)
                    var line: String?
                    while (running && reader.readLine().also { line = it } != null) {
                        val raw = line ?: continue
                        if (!raw.startsWith("data:")) continue
                        val json = JSONObject(raw.substring(5).trim())
                        when (json.optString("type")) {
                            "hello" -> {
                                val items = json.optJSONArray("pending") ?: continue
                                for (i in 0 until items.length()) {
                                    showApproval(host, token, ApproveClient.parseCard(items.getJSONObject(i)))
                                }
                            }
                            "approval" -> showApproval(host, token, ApproveClient.parseCard(json))
                            "resolved" -> OverlayController.hide(this)
                        }
                    }
                } catch (_: Exception) {
                    try {
                        Thread.sleep(2000)
                    } catch (_: InterruptedException) {
                        break
                    }
                } finally {
                    conn?.disconnect()
                }
            }
        }.also { it.start() }
    }

    private fun showApproval(host: String, token: String, card: ApprovalCard) {
        if (card.id.isBlank()) return
        notifyApproval(host, token, card)
        if (OverlayController.canDraw(this)) {
            val app = applicationContext
            android.os.Handler(mainLooper).post {
                OverlayController.show(app, host, token, card)
            }
        }
    }

    private fun notifyApproval(host: String, token: String, card: ApprovalCard) {
        val intent = Intent(this, OverlayActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            putExtra("id", card.id)
            putExtra("toolName", card.toolName)
            putExtra("reason", card.reason)
            putExtra("command", card.command)
            putExtra("summary", card.summary)
            putExtra("cwd", card.cwd)
            putExtra("host", host)
            putExtra("token", token)
        }
        val pending = PendingIntent.getActivity(
            this,
            card.id.hashCode(),
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        val notification: Notification = NotificationCompat.Builder(this, CHANNEL_APPROVE)
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setContentTitle("需要批准：${card.toolName.ifBlank { "命令" }}")
            .setContentText(card.summary.ifBlank { card.command })
            .setStyle(NotificationCompat.BigTextStyle().bigText("${card.summary}\n${card.command}"))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(Notification.CATEGORY_ALARM)
            .setAutoCancel(true)
            .setContentIntent(pending)
            .build()
        val manager = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        manager.notify(card.id.hashCode(), notification)
    }

    private fun prefs() = getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    companion object {
        const val PREFS = "dsh_approve"
        const val EXTRA_HOST = "host"
        const val EXTRA_TOKEN = "token"
        private const val CHANNEL_STATUS = "dsh_status"
        private const val CHANNEL_APPROVE = "dsh_approve"

        fun start(context: Context, host: String, token: String) {
            val intent = Intent(context, ApprovalWatchService::class.java)
                .putExtra(EXTRA_HOST, host)
                .putExtra(EXTRA_TOKEN, token)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(intent)
            } else {
                context.startService(intent)
            }
        }

        fun stop(context: Context) {
            context.stopService(Intent(context, ApprovalWatchService::class.java))
        }
    }
}
