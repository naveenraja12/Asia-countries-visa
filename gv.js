// ===================================
// GLOBEVISA - COUNTRY DATABASE
// ===================================

const countries = [
    {
        code: "IN",
        name: "India",
        flag: "🇮🇳",
        capital: "New Delhi",
        currency: "Indian Rupee (INR)",
        website: "https://indianvisaonline.gov.in/"
    },
    {
        code: "PK",
        name: "Pakistan",
        flag: "🇵🇰",
        capital: "Islamabad",
        currency: "Pakistani Rupee (PKR)",
        website: "https://dgip.gov.pk/"
    },
    {
        code: "NP",
        name: "Nepal",
        flag: "🇳🇵",
        capital: "Kathmandu",
        currency: "Nepalese Rupee (NPR)",
        website: "https://www.immigration.gov.np/"
    },
    {
        code: "LK",
        name: "Sri Lanka",
        flag: "🇱🇰",
        capital: "Sri Jayawardenepura Kotte",
        currency: "Sri Lankan Rupee (LKR)",
        website: "https://www.eta.gov.lk/"
    },
    {
        code: "MM",
        name: "Myanmar",
        flag: "🇲🇲",
        capital: "Naypyidaw",
        currency: "Myanmar Kyat (MMK)",
        website: "https://evisa.moip.gov.mm/"
    },
    {
        code: "BD",
        name: "Bangladesh",
        flag: "🇧🇩",
        capital: "Dhaka",
        currency: "Bangladeshi Taka (BDT)",
        website: "https://visa.gov.bd/"
    },
    {
        code: "AF",
        name: "Afghanistan",
        flag: "🇦🇫",
        capital: "Kabul",
        currency: "Afghan Afghani (AFN)",
        website: "https://mfa.gov.af/"
    },
    {
        code: "CN",
        name: "China",
        flag: "🇨🇳",
        capital: "Beijing",
        currency: "Chinese Yuan (CNY)",
        website: "https://www.visaforchina.cn/"
    }
];


// ===================================
// INITIALIZE DROPDOWNS
// ===================================

const fromCountry = document.getElementById("fromCountry");
const toCountry = document.getElementById("toCountry");

function loadDropdowns() {

    countries.forEach(country => {

        const option1 = document.createElement("option");
        option1.value = country.code;
        option1.textContent = `${country.flag} ${country.name}`;

        const option2 = option1.cloneNode(true);

        fromCountry.appendChild(option1);
        toCountry.appendChild(option2);
    });

    fromCountry.value = "IN";
    toCountry.value = "LK";
}

loadDropdowns();


// ===================================
// SWAP COUNTRIES
// ===================================

function swapCountries() {

    const first = fromCountry.value;
    const second = toCountry.value;

    fromCountry.value = second;
    toCountry.value = first;

}


// ===================================
// VISA ROUTE CHECKER
// ===================================

function checkVisa() {

    const fromCode = fromCountry.value;
    const toCode = toCountry.value;

    const result = document.getElementById("visaResult");

    if (!fromCode || !toCode) {

        result.innerHTML = `
            <div class="alert alert-warning mt-4">
                Please select both countries.
            </div>
        `;

        return;
    }

    const from = countries.find(c => c.code === fromCode);
    const to = countries.find(c => c.code === toCode);

    // Same country selection
    if (fromCode === toCode) {

        result.innerHTML = `
            <div class="result-card">
                <div class="result-route">
                    ${from.flag} ${from.name}
                    →
                    ${to.flag} ${to.name}
                </div>

                <div class="alert alert-info">
                    <strong>Same Country Selection</strong>
                    <p class="mb-0">
                        Both selected countries are the same.
                        No international border crossing is involved.
                    </p>
                </div>
            </div>
        `;

        return;
    }

    // International route
    result.innerHTML = `
        <div class="result-card">

            <div class="result-route">
                ${from.flag} ${from.name}
                → 
                ${to.flag} ${to.name}
            </div>

            <div class="result-info">
                <h6>From Country</h6>
                <p>${from.name}</p>
            </div>

            <div class="result-info">
                <h6>Destination Country</h6>
                <p>${to.name}</p>
            </div>

            <div class="result-info">
                <h6>Visa Requirement</h6>
                <p>
                    Route-specific visa information has not yet been
                    verified in this demonstration database.
                </p>
            </div>

            <div class="result-info">
                <h6>Important Documents</h6>
                <p>
                    Passport and any applicable visa or travel
                    authorization. Exact requirements must be confirmed
                    with the destination country's immigration authority.
                </p>
            </div>

            <div class="result-info">
                <h6>Application Information</h6>
                <p>
                    Check the destination country's official immigration
                    or embassy website for current application procedures,
                    fees and permitted stay.
                </p>
            </div>

            <div class="text-center mt-3">
                <a href="${to.website}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="official-btn">
                   Official Information ↗
                </a>
            </div>

            <div class="alert alert-warning mt-4 mb-0">
                <strong>Travel Advisory:</strong>
                Visa eligibility depends on nationality, passport type,
                travel purpose and current immigration rules.
                Verify before booking your journey.
            </div>

        </div>
    `;

}


// ===================================
// COUNTRY CARDS
// ===================================

const countryList = document.getElementById("countryList");

function displayCountries(list) {

    countryList.innerHTML = "";

    document.getElementById("noCountries").hidden =
        list.length !== 0;

    list.forEach(country => {

        const card = document.createElement("div");

        card.className = "col-sm-6 col-lg-3";

        card.innerHTML = `
            <div class="country-card">

                <div class="country-flag">
                    ${country.flag}
                </div>

                <h5>${country.name}</h5>

                <p>Capital: ${country.capital}</p>

                <button class="btn"
                    onclick="selectCountry('${country.code}')">
                    Select Country
                </button>

            </div>
        `;

        countryList.appendChild(card);
    });
}

displayCountries(countries);


// ===================================
// SELECT COUNTRY FROM CARD
// ===================================

function selectCountry(code) {

    if (fromCountry.value === code) {
        toCountry.value = code;
    } else {
        fromCountry.value = code;
    }

    document.getElementById("checker")
        .scrollIntoView({ behavior: "smooth" });

    checkVisa();
}


// ===================================
// SEARCH COUNTRIES
// ===================================

document.getElementById("searchCountry")
    .addEventListener("input", function () {

        const search = this.value.toLowerCase();

        const filtered = countries.filter(country =>
            country.name.toLowerCase().includes(search)
        );

        displayCountries(filtered);
    });


// ===================================
// END
// ===================================