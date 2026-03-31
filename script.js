const data = [
    {
        resultlink: 'https://dpe.gov.bd/pages/static-pages/691997b1933eb65569dde182',
        Visit: 'https://dpe.gov.bd/',
        title: "Primary School Certificate PSC",
        img: "./ChatGPT Image Mar 28, 2026, 03_47_28 PM.png",
        page: "#"
    },
    {
        resultlink: 'https://eboardresults.com/v2/home?lang=bn',
        Visit: 'http://www.educationboard.gov.bd/',
        title: " Junior School certificate JSC,JDC",
        img: "",
        page: "#"
    },
    {
        resultlink: 'https://eboardresults.com/v2/home?lang=bn',
        Visit: 'http://www.educationboard.gov.bd/',
        title: "Secondary school certificate SSC,Dakhil,Vocational",
        img: "",
        page: "#"
    },
    {
        resultlink: 'https://eboardresults.com/v2/home?lang=bn',
        Visit: 'http://www.educationboard.gov.bd/',
        title: "Higher Secondary Certificate HSC,Alim,Vocational",
        img: "",
        page: "#"
    },
    {
        resultlink: 'http://www.educationboardresults.gov.bd/',
        Visit: 'http://www.educationboard.gov.bd/',
        title: "JSC,JDC,SSC,HSC,Dakhil,Alim,Voc",
        img: "",
        page: "#"
    },
    {
        resultlink: 'https://btebresultszone.com/results',
        Visit: 'https://bteb.gov.bd/',
        title: " Diploma in Engineering BTEB1",
        img: "",
        page: "#"
    },
    {
        resultlink: 'http://180.211.162.102:8444/result_arch/index.php',
        Visit: 'https://bteb.gov.bd/',
        title: " Diploma in Engineering BTEB2",
        img: "",
        page: "#"
    },
    {
        resultlink: 'https://wifaqresult.com/',
        Visit: 'https://most.gov.bd/',
        title: "কওমী মাদরাসা শিক্ষাবোর্ড (Madrasa)",
        img: "",
        page: "#"
    },
    {
        resultlink: 'http://results.nu.ac.bd/',
        Visit: 'https://www.nu.ac.bd/',
        title: "National University NU",
        img: "",
        page: "#"
    },
    {
        resultlink: 'https://result.bou.ac.bd/',
        Visit: 'https://www.bou.ac.bd/',
        title: "Bangladesh Open University BOU1",
        img: "",
        page: "#"
    },
    {
        resultlink: 'https://exam.bou.ac.bd/',
        Visit: 'https://www.bou.ac.bd/',
        title: "Bangladesh Open University BOU2",
        img: "",
        page: "#"
    },
    {
        resultlink: 'http://ntrca.teletalk.com.bd/result/',
        Visit: '',
        title: "শিক্ষক নিবন্ধন (NTRCA)",
        img: "",
        page: "#"
    },

];

const container = document.getElementById("cards");

function showCards(items) {
    container.innerHTML = "";
    items.forEach(item => {
        container.innerHTML += `
   <div class="glass card p-4 rounded-xl shadow transition duration-300">

        <img src="${item.img}" class="w-full h-40 rounded-md mx-auto mb-3">

        <h2 class="text-center font-bold text-lg mb-2 text-[#4f5c5e]">${item.title}</h2>

        <p class="text-sm text-[#999ea0] text-center">
            Easily view education-related information and results
        </p>

        <p class="text-[#5f6569] mb-2"></p>

        <div class="flex gap-2">
            <button onclick="goPage('${item.resultlink}')"
                class="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
                Result
            </button>

            <button onclick="goPage('${item.Visit}')" class="flex-1 border text-[#3b4446] py-2 rounded-lg hover:bg-gray-100">
                <i class="fa-solid fa-globe"></i>Visit
            </button>
        </div>

    </div>
    `;
    });
}

showCards(data);

// Advanced Search
document.getElementById("search").addEventListener("input", function () {
    const value = this.value.toLowerCase();

    const filtered = data.filter(item =>
        item.title.toLowerCase().includes(value)
    );

    showCards(filtered);
});

// Redirect
function goPage(page) {
    window.location.href = page;
}