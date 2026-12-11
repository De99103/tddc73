import 'package:material_ui/material_ui.dart';

import 'widgets/credit_card.dart';
import 'widgets/card_form.dart';
import 'utils/card_utils.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: PaymentPage(),
    );
  }
}

class PaymentPage extends StatefulWidget {
  const PaymentPage({super.key});

  @override
  State<PaymentPage> createState() => _PaymentPageState();
}

class _PaymentPageState extends State<PaymentPage> {
  // State
  String cardNumber = '';
  String cardName = '';
  String expiryMonth = '';
  String expiryYear = '';
  String cvv = '';
  bool isCardFlipped = false;

  // Update state
  void updateCardNumber(String value) {
    setState(() {
      cardNumber = value;
    });
  }

  void updateCardName(String value) {
    setState(() {
      cardName = value;
    });
  }

  void updateExpiryMonth(String value) {
    setState(() {
      expiryMonth = value;
    });
  }

  void updateExpiryYear(String value) {
    setState(() {
      expiryYear = value;
    });
  }

  void updateCvv(String value) {
    setState(() {
      cvv = value;
    });
  }

  void updateCardFlip(bool value) {
    setState(() {
      isCardFlipped = value;
    });
  }

  // Format card number
  // String formatCardNumber(String number) {
  //   String padded = number.padRight(16, '#');

  //   return padded.substring(0, 4) +
  //       ' ' +
  //       padded.substring(4, 8) +
  //       ' ' +
  //       padded.substring(8, 12) +
  //       ' ' +
  //       padded.substring(12, 16);
  // }

  // User interface
  
  @override
Widget build(BuildContext context) {
  return Scaffold(
    backgroundColor: const Color(0xFFD4E8FA),

    body: Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(20),

        child: Stack(
          alignment: Alignment.topCenter,
          children: [
            Padding(
              padding: const EdgeInsets.only(top: 140),
              child: CardForm(
                onCardNumberChanged: updateCardNumber,
                onCardNameChanged: updateCardName,
                onExpiryMonthChanged: updateExpiryMonth,
                onExpiryYearChanged: updateExpiryYear,
                onCvvChanged: updateCvv,
                onCardFlipChanged: updateCardFlip,
              ),
            ),

            Positioned(
              top: 0,
              child: CreditCard(
                cardNumber: formatCardNumber(cardNumber),
                cardName: cardName,
                expiryMonth: expiryMonth,
                expiryYear: expiryYear,
                cardType: getCardType(cardNumber),
                cvv: cvv,
                isCardFlipped: isCardFlipped,
              ),
            ),
          ],
        ),
      ),
    ),
  );
}
}
