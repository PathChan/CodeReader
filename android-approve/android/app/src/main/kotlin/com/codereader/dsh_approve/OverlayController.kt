package com.codereader.dsh_approve

import android.content.Context
import android.graphics.PixelFormat
import android.os.Build
import android.provider.Settings
import android.view.LayoutInflater
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.TextView
import java.util.concurrent.Executors

object OverlayController {
    private var view: View? = null

    fun canDraw(context: Context): Boolean {
        return Settings.canDrawOverlays(context)
    }

    fun show(context: Context, host: String, token: String, card: ApprovalCard) {
        hide(context)
        val inflater = LayoutInflater.from(context)
        val root = inflater.inflate(R.layout.overlay_approval, null)
        bind(root, host, token, card) { hide(context) }
        val type = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        } else {
            @Suppress("DEPRECATION")
            WindowManager.LayoutParams.TYPE_PHONE
        }
        val params = WindowManager.LayoutParams(
            WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.MATCH_PARENT,
            type,
            WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
                WindowManager.LayoutParams.FLAG_DIM_BEHIND,
            PixelFormat.TRANSLUCENT,
        )
        params.dimAmount = 0.45f
        val wm = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
        wm.addView(root, params)
        view = root
    }

    fun hide(context: Context) {
        val current = view ?: return
        val wm = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
        try {
            wm.removeView(current)
        } catch (_: Exception) {
        }
        view = null
    }

    fun bind(root: View, host: String, token: String, card: ApprovalCard, onDone: () -> Unit) {
        val command = if (card.cwd.isNotBlank()) "${card.cwd}\n${card.command}" else card.command
        root.findViewById<TextView>(R.id.summary).text = card.summary.ifBlank { "智能体请求执行一条需要你确认的命令。" }
        root.findViewById<TextView>(R.id.tool).text = "工具：${card.toolName}"
        root.findViewById<TextView>(R.id.command).text = command.ifBlank { "（无命令详情）" }
        val executor = Executors.newSingleThreadExecutor()
        fun send(allow: Boolean) {
            root.findViewById<Button>(R.id.approve).isEnabled = false
            root.findViewById<Button>(R.id.reject).isEnabled = false
            executor.execute {
                ApproveClient.decide(host, token, card.id, allow)
                root.post { onDone() }
            }
        }
        root.findViewById<Button>(R.id.approve).setOnClickListener { send(true) }
        root.findViewById<Button>(R.id.reject).setOnClickListener { send(false) }
    }
}
