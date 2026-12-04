import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const ApproveApp());
}

class ApproveApp extends StatelessWidget {
  const ApproveApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'DSH 批准',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF2563EB)),
        useMaterial3: true,
      ),
      home: const PairPage(),
    );
  }
}

class PairPage extends StatefulWidget {
  const PairPage({super.key});

  @override
  State<PairPage> createState() => _PairPageState();
}

class _PairPageState extends State<PairPage> {
  static const _native = MethodChannel('dsh_approve/native');
  final _host = TextEditingController();
  final _token = TextEditingController();
  String _error = '';
  String _status = '未连接';
  bool _watching = false;
  bool _canOverlay = false;

  @override
  void initState() {
    super.initState();
    _restore();
  }

  @override
  void dispose() {
    _host.dispose();
    _token.dispose();
    super.dispose();
  }

  Future<void> _restore() async {
    try {
    final prefs = await SharedPreferences.getInstance();
    _host.text = prefs.getString('host') ?? '';
    _token.text = prefs.getString('token') ?? '';
    final overlay = await _native.invokeMethod<bool>('canDrawOverlays') ?? false;
    if (!mounted) return;
    setState(() {
      _canOverlay = overlay;
      _watching = prefs.getBool('watching') ?? false;
      _status = _watching ? '已开始监听' : '未连接';
    });
    } catch (_) {}
  }

  String _normalizedHost() {
    var value = _host.text.trim();
    if (value.startsWith('dshapprove:')) {
      final payload = value.substring('dshapprove:'.length);
      final hash = payload.indexOf('#');
      if (hash >= 0) {
        _token.text = payload.substring(hash + 1);
        value = payload.substring(0, hash);
        _host.text = value;
      }
    }
    if (value.isNotEmpty && !value.startsWith('http://') && !value.startsWith('https://')) {
      value = 'http://$value';
    }
    return value.replaceAll(RegExp(r'/$'), '');
  }

  Future<void> _connect() async {
    setState(() => _error = '');
    final host = _normalizedHost();
    final token = _token.text.trim();
    if (host.isEmpty || token.isEmpty) {
      setState(() => _error = '请填写电脑地址和配对密钥');
      return;
    }
    final notify = await Permission.notification.request();
    if (!notify.isGranted) {
      setState(() => _error = '需要通知权限，否则无法弹出批准提醒');
      await _native.invokeMethod('openNotificationSettings');
      return;
    }
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('host', host);
    await prefs.setString('token', token);
    await prefs.setBool('watching', true);
    await _native.invokeMethod('startWatch', {'host': host, 'token': token});
    final overlay = await _native.invokeMethod<bool>('canDrawOverlays') ?? false;
    if (!mounted) return;
    setState(() {
      _watching = true;
      _canOverlay = overlay;
      _status = overlay ? '已连接，待批准命令会通知并悬浮显示' : '已连接。请开启「显示在其他应用上层」，点击通知后才会弹出悬浮框';
    });
    if (!overlay) {
      await _native.invokeMethod('openOverlaySettings');
    }
  }

  Future<void> _disconnect() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('watching', false);
    await _native.invokeMethod('stopWatch');
    if (!mounted) return;
    setState(() {
      _watching = false;
      _status = '已停止监听';
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(20, 28, 20, 24),
          children: [
            const Text('DSH 批准', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w700)),
            const SizedBox(height: 8),
            const Text(
              '只做一件事：电脑上的 DSH 需要你批准命令时，弹出通知；点通知后出现悬浮框，可批准或拒绝。',
              style: TextStyle(height: 1.5, color: Color(0xFF4B5563)),
            ),
            const SizedBox(height: 24),
            _field('电脑地址', '192.168.1.8:18765', _host),
            const SizedBox(height: 12),
            _field('配对密钥', '在 DSH 设置 → 文件树设置 → 手机批准', _token, obscure: true),
            if (_error.isNotEmpty) ...[
              const SizedBox(height: 12),
              Text(_error, style: const TextStyle(color: Color(0xFFB91C1C))),
            ],
            const SizedBox(height: 16),
            Text(_status, style: const TextStyle(color: Color(0xFF2563EB))),
            const SizedBox(height: 8),
            Text(
              _canOverlay ? '悬浮窗权限已开启' : '尚未开启悬浮窗权限：批准框无法盖在其他 App 上',
              style: const TextStyle(color: Color(0xFF6B7280), fontSize: 13),
            ),
            const SizedBox(height: 20),
            _button(_watching ? '重新连接' : '开始监听', _connect, filled: true),
            const SizedBox(height: 10),
            _button('停止监听', _watching ? _disconnect : null, filled: false),
            const SizedBox(height: 10),
            _button('打开悬浮窗权限', () => _native.invokeMethod('openOverlaySettings'), filled: false),
          ],
        ),
      ),
    );
  }

  Widget _field(String label, String hint, TextEditingController controller, {bool obscure = false}) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: const TextStyle(fontWeight: FontWeight.w600)),
        const SizedBox(height: 6),
        TextField(
          controller: controller,
          obscureText: obscure,
          decoration: InputDecoration(
            hintText: hint,
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
          ),
        ),
      ],
    );
  }

  Widget _button(String label, VoidCallback? onPressed, {required bool filled}) {
    return AnimatedScaleButton(
      onPressed: onPressed,
      child: Container(
        height: 48,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: onPressed == null
              ? const Color(0xFFE5E7EB)
              : (filled ? const Color(0xFF2563EB) : Colors.white),
          borderRadius: BorderRadius.circular(12),
          border: filled ? null : Border.all(color: const Color(0xFFD1D5DB)),
        ),
        child: Text(
          label,
          style: TextStyle(
            color: filled ? Colors.white : const Color(0xFF111827),
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
    );
  }
}

class AnimatedScaleButton extends StatefulWidget {
  const AnimatedScaleButton({super.key, required this.onPressed, required this.child});

  final VoidCallback? onPressed;
  final Widget child;

  @override
  State<AnimatedScaleButton> createState() => _AnimatedScaleButtonState();
}

class _AnimatedScaleButtonState extends State<AnimatedScaleButton> {
  double _scale = 1;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: widget.onPressed == null ? null : (_) => setState(() => _scale = 0.96),
      onTapUp: (_) {
        setState(() => _scale = 1);
        widget.onPressed?.call();
      },
      onTapCancel: () => setState(() => _scale = 1),
      child: AnimatedScale(
        scale: _scale,
        duration: const Duration(milliseconds: 90),
        child: widget.child,
      ),
    );
  }
}
