import 'package:flutter_test/flutter_test.dart';
import 'package:dsh_approve/main.dart';

void main() {
  testWidgets('shows pairing screen', (tester) async {
    await tester.pumpWidget(const ApproveApp());
    expect(find.text('DSH 批准'), findsOneWidget);
    expect(find.text('开始监听'), findsOneWidget);
  });
}
