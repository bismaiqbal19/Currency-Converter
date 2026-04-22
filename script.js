function convertCurrency() {
    const amount = document.getElementById("amount").value;
    const fromCurrency = document.getElementById("fromCurrency").value;
    const toCurrency = document.getElementById("toCurrency").value;
  
    if (!amount) {
      document.getElementById("result").innerText = "Please enter an amount.";
      return;
    }
  
    // Basic static rates (fundamentals only, no API)
    const rates = {
      USD: { PKR: 280, EUR: 0.92, GBP: 0.78, JPY: 150 },
      PKR: { USD: 0.0036, EUR: 0.0033, GBP: 0.0028, JPY: 0.54 },
      EUR: { USD: 1.09, PKR: 305, GBP: 0.85, JPY: 163 },
      GBP: { USD: 1.28, PKR: 360, EUR: 1.17, JPY: 190 },
      JPY: { USD: 0.0067, PKR: 1.85, EUR: 0.0061, GBP: 0.0053 }
    };
  
    let resultText = "";
  
    if (fromCurrency === toCurrency) {
      resultText = `Same currency selected. Amount: ${amount} ${fromCurrency}`;
    } else {
      const rate = rates[fromCurrency][toCurrency];
      const converted = (amount * rate).toFixed(2);
      resultText = `${amount} ${fromCurrency} = ${converted} ${toCurrency}`;
    }
  
    document.getElementById("result").innerText = resultText;
  }
  