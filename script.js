function createConnection() {

    const sister = document.getElementById("sisterName").value.trim();
    const brother = document.getElementById("brotherName").value.trim();

    const sisterDisplay = document.getElementById("sisterDisplay");
    const brotherDisplay = document.getElementById("brotherDisplay");
    const result = document.getElementById("result");

    const qrSection = document.getElementById("qrSection");
    const qrCode = document.getElementById("qrcode");
    const rakhiIdDisplay = document.getElementById("rakhiId");

    // Check names
    if (sister === "" || brother === "") {

        result.innerHTML = `
            <div>CONNECTION STATUS</div>

            <strong style="color:#ff6b6b;">
                ERROR: BOTH IDENTITIES REQUIRED
            </strong>
        `;

        return;
    }

    // Show names
    sisterDisplay.textContent = sister;
    brotherDisplay.textContent = brother;

    // Generate unique Rakhi ID
    const rakhiID =
        "RC-" +
        Math.random().toString(36).substring(2, 6).toUpperCase() +
        "-" +
        Math.random().toString(36).substring(2, 6).toUpperCase();

    // Hide QR while connecting
    qrSection.style.display = "none";

    // Step 1
    result.innerHTML = `
        <div>RAKHI CONNECT PROTOCOL</div>

        <strong>
            INITIALIZING SECURE CONNECTION...
        </strong>
    `;

    // Step 2
    setTimeout(() => {

        result.innerHTML = `
            <div>RAKHI CONNECT PROTOCOL</div>

            <strong style="color:#00ff9d;">
                ✓ IDENTITY REGISTERED
            </strong>
        `;

    }, 1000);


    // Step 3
    setTimeout(() => {

        result.innerHTML = `
            <div>RAKHI CONNECT PROTOCOL</div>

            <strong style="color:#00ff9d;">
                ✓ FAMILY CONNECTION CREATED
            </strong>
        `;

    }, 2000);


    // Step 4
    setTimeout(() => {

        result.innerHTML = `
            <div>RAKHI CONNECT PROTOCOL</div>

            <strong style="color:#00ff9d;">
                ✓ SECURE CHANNEL ESTABLISHED
            </strong>
        `;

    }, 3000);


    // Step 5
    setTimeout(() => {

        result.innerHTML = `
            <div>CONNECTION STATUS</div>

            <strong style="color:#00ff9d;">
                ● CONNECTION ACTIVE
            </strong>

            <div style="margin-top:10px;">
                RAKHI ID: ${rakhiID}
            </div>

            <div style="margin-top:6px;">
                ${sister} ❤️ ${brother}
            </div>
        `;


        // Show QR section
        qrSection.style.display = "block";


        // Remove old QR
        qrCode.innerHTML = "";


        // Create verification URL
        const baseURL =
            window.location.href.substring(
                0,
                window.location.href.lastIndexOf("/")
            );


        const verifyURL =
            `${baseURL}/verify.html?sister=${encodeURIComponent(sister)}&brother=${encodeURIComponent(brother)}&id=${encodeURIComponent(rakhiID)}`;


        // Generate QR
        new QRCode(qrCode, {

            text: verifyURL,

            width: 180,

            height: 180

        });


        // Show Rakhi ID
        rakhiIdDisplay.textContent = rakhiID;


    }, 4000);

}