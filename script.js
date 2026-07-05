document.getElementById("loanForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const amount = document.getElementById("amount").value;

  alert(
    "Application Submitted!\n\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Loan Amount: " + amount
  );
});
