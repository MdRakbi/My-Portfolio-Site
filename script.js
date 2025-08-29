        const links = document.querySelectorAll("#menu li a");
        const sections = document.querySelectorAll(".content");
        const logo = document.getElementById("logo");

        function showSection(sectionId) {
        sections.forEach(section => section.classList.add("hidden"));
        document.getElementById(sectionId).classList.remove("hidden");
        }

        logo.addEventListener("click", () => {
        showSection("home");
        });

        // কাস্টম কারসর 
        new kursor({
            type: 1
        })

    links.forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault(); // ডিফল্ট লিঙ্ক বন্ধ

        // সব সেকশন লুকাও
        sections.forEach(section => section.classList.add("hidden"));

        // target id বের করো
        const targetId = link.getAttribute("data-target");

        // শুধু সেই সেকশন দেখাও
        document.getElementById(targetId).classList.remove("hidden");
      });
    });

    





