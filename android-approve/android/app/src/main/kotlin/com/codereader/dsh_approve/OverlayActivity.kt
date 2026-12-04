package com.codereader.dsh_approve

import android.app.Activity
import android.os.Bundle

class OverlayActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.overlay_approval)
        val card = ApprovalCard(
            id = intent.getStringExtra("id").orEmpty(),
            toolName = intent.getStringExtra("toolName").orEmpty(),
            reason = intent.getStringExtra("reason").orEmpty(),
            command = intent.getStringExtra("command").orEmpty(),
            summary = intent.getStringExtra("summary").orEmpty(),
            cwd = intent.getStringExtra("cwd").orEmpty(),
        )
        OverlayController.bind(
            findViewById(android.R.id.content),
            intent.getStringExtra("host").orEmpty(),
            intent.getStringExtra("token").orEmpty(),
            card,
        ) { finish() }
    }
}
