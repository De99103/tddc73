String getCardType(String number) {
  if (number.startsWith('4')) {
    return 'visa';
  }

  if (RegExp(r'^5[1-5]').hasMatch(number)) {
    return 'mastercard';
  }

  if (number.length >= 4) {
    final prefix = int.parse(number.substring(0, 4));

    if (prefix >= 2221 && prefix <= 2720) {
      return 'mastercard';
    }

    if (prefix >= 3528 && prefix <= 3589) {
      return 'jcb';
    }
  }

  if (RegExp(r'^3[47]').hasMatch(number)) {
    return 'amex';
  }

  if (RegExp(r'^(6011|65|64[4-9])').hasMatch(number)) {
    return 'discover';
  }

  if (RegExp(r'^(30[0-5]|36|38|39)').hasMatch(number)) {
    return 'dinersclub';
  }

  if (number.startsWith('62')) {
    return 'unionpay';
  }

  if (RegExp(r'^(9792|2205[0-2])').hasMatch(number)) {
    return 'troy';
  }

  return 'unknown';
}

String formatCardNumber(String number) {
  if (getCardType(number) == 'amex') {
    final padded = number.padRight(15, '#');

    return '${padded.substring(0, 4)} '
           '${padded.substring(4, 10)} '
           '${padded.substring(10, 15)}';
  }

  final padded = number.padRight(16, '#');

  return '${padded.substring(0, 4)} '
         '${padded.substring(4, 8)} '
         '${padded.substring(8, 12)} '
         '${padded.substring(12, 16)}';
}


// Validate card number
String? validateCardNumber(String? number) {
  if (number == null || number.isEmpty) {
    return 'Enter your card number';
  }

  final cardType = getCardType(number);
  final requiredLength = cardType == 'amex' ? 15 : 16;

  if (number.length != requiredLength) {
    return 'Card number must contain $requiredLength digits';
  }

  return null;
}

// Validate cardholder name
String? validateCardName(String? name) {
  if (name == null || name.trim().isEmpty) {
    return 'Enter your name';
  }

  if (!RegExp(r'\p{L}', unicode: true).hasMatch(name)) {
    return 'Enter a valid name';
  }

  return null;
}

// Validate expiration date
String? validateExpiryDate(String? month, String? year) {
  if (month == null || month.isEmpty) {
    return 'Select month';
  }

  if (year == null || year.isEmpty) {
    return 'Select year';
  }

  final now = DateTime.now();

  final selectedMonth = int.parse(month);
  final selectedYear = int.parse(year);

  if (selectedYear < now.year ||
      (selectedYear == now.year && selectedMonth < now.month)) {
    return 'Card expired';
  }

  return null;
}

// Validate CVV
String? validateCvv(String? cvv, String cardType) {
  if (cvv == null || cvv.isEmpty) {
    return 'Required';
  }

  final requiredLength = cardType == 'amex' ? 4 : 3;

  if (cvv.length != requiredLength) {
    return '$requiredLength digits required';
  }

  return null;
}
