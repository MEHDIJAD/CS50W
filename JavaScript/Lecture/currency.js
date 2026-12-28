document.addEventListener("DOMContentLoaded", function() {
	document.querySelector('form').onsubmit = function() {		
		fetch("https://api.frankfurter.dev/v1/latest?base=USD")
		.then(response => response.json())
		.then(data => {
			const currency = document.querySelector('#currency').value.toUpperCase();
			const rate = data.rates[currency];
			if (rate !== undefined) {
				document.querySelector('#result').innerHTML = `1 USD = ${rate} ${currency}`;
			} else {
				document.querySelector('#result').innerHTML = `Currency not found`;
			}
		})
		.catch(error => {
			console.error('Error fetching currency data:', error);
		});
		return false;
	}
})
