package com.codereader.dsh_approve

data class ApprovalCard(
    val id: String,
    val toolName: String,
    val reason: String,
    val command: String,
    val summary: String,
    val cwd: String,
)
