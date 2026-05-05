emailjs.init("ShCQYHy1yIBu8aS5L");

let votes = JSON.parse(localStorage.getItem("votes")) || {
  Perumal: 0,
  Kartick: 0
};

function vote(candidate) {

  if (localStorage.getItem("voted")) {
    alert("⚠️ You have already voted");
    return;
  }

  if (!confirm("Confirm your vote?")) return;

  let countdown = 5;
  let interval = setInterval(() => {
    console.log(countdown);
    countdown--;

    if (countdown < 0) {
      clearInterval(interval);

      votes[candidate]++;
      localStorage.setItem("votes", JSON.stringify(votes));
      localStorage.setItem("voted", true);

      generateReceipt();
      sendEmail(candidate);

      alert("✅ Vote submitted successfully!");
    }
  }, 1000);
}

// 🧾 Generate Image Receipt
function generateReceipt() {
  let canvas = document.getElementById("receiptCanvas");
  let ctx = canvas.getContext("2d");

  canvas.width = 400;
  canvas.height = 300;

  ctx.fillStyle = "#111";
  ctx.fillRect(0,0,400,300);

  ctx.fillStyle = "#00ffcc";
  ctx.font = "16px Arial";

  let voteID = "VOTE-" + Math.floor(Math.random()*100000);

  ctx.fillText("Voting Portal Receipt", 80, 40);
  ctx.fillText("Vote ID: " + voteID, 50, 100);
  ctx.fillText("Time: " + new Date().toLocaleString(), 50, 140);
  ctx.fillText("Status: Voted Successfully", 50, 180);
  ctx.fillText("Thank You for Voting!", 70, 230);

  let img = canvas.toDataURL("image/png");

  let link = document.createElement("a");
  link.download = "vote_receipt.png";
  link.href = img;
  link.click();
}

// 📧 Send Email to Admin
function sendEmail(candidate) {
  emailjs.send("service_118fge2", "template_we1g3o4", {
    candidate: candidate,
    time: new Date().toLocaleString()
  });
}

// 🔐 Admin Login
function adminLogin() {
  let email = document.getElementById("adminEmail").value;
  let pass = document.getElementById("adminPass").value;

  if (email === "vkkishore28@gmail.com" && pass === "Kishore@2026") {
    document.getElementById("dashboard").style.display = "block";
    loadCharts();
  } else {
    alert("Invalid login");
  }
}

// 📊 Charts
function loadCharts() {
  let ctx1 = document.getElementById("pieChart");
  let ctx2 = document.getElementById("barChart");

  new Chart(ctx1, {
    type: "pie",
    data: {
      labels: ["Perumal", "Kartick"],
      datasets: [{
        data: [votes.Perumal, votes.Kartick]
      }]
    }
  });

  new Chart(ctx2, {
    type: "bar",
    data: {
      labels: ["Perumal", "Kartick"],
      datasets: [{
        data: [votes.Perumal, votes.Kartick]
      }]
    }
  });
}
