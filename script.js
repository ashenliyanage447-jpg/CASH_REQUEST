const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxLnnxNaSJcPtZfwzNiLdC56_1WSc_-ZxQ-QdZwIH_n2Lipu39Y1g4JoK0tHIL608Mhjw/exec";
const ADMIN_PASSWORD = "123";
let reportLog = [],
    userEditedWords = false,
    pendingData = null;
window.noteCount = "0";
let dailyChartInstance, bankChartInstance, branchChartInstance;
const hnbBranches = {
    Ambalangoda: "No.16, New Road, Ambalangoda.",
    Akuressa: "No. 124, Matara Road, Akuressa.",
    Ampara: "No. 975, Brown Junction, D.S. Senanayake Street, Ampara.",
    Anuradhapura: "No. 521/6, Maithreepala Senanayake Mawatha, Anuradhapura.",
    Avissawella: "93/1, Colombo Road, Ukwaththa, Avissawella.",
    Ambalantota: "No.37, Main Street, Ambalantota",
    Balangoda: "No. 27, Haputhale Road, Balangoda.",
    Batticaloa: "No.209, Trincomalee Road, Batticaloa.",
    Bandarawela: "No.191, Main Street, Bandarawela.",
    Bentota: "149 1/2, Colombo Road, Bentota.",
    Chilaw: "No. 288 L, Colombo Road, Maikkulama, Chilaw.",
    Chunnakkam: "K K S Road, Chunnakam East, Chunnakam.",
    Eheliyogoda: "No.367/A, Rathnapura Road, Eheliyogoda.",
    Elakanda: "No.10, Thimbirigasyaya, Elakanda, Wattala.",
    Elpitiya: "No. 44C/44D, Pituwala Road, Elpitiya.",
    Embilipitiya: "No. 127 C, New Town, Embilipitiya.",
    Galle: "No. 12, Park Road, Kaluwella, Galle.",
    Gampola: "No. 190, Kandy Road, Gampola.",
    Giriulla: "No. 116, Kurunegala Road, Giriulla.",
    Godagama: "No 159/3/B, Highlevel Road, Godagama, Homagama.",
    Hatton: "No.127, Main Street, Hatton.",
    Hanwella: "No.40, Main Street, Hanwella.",
    "Horana Town": "No. 439 A, Panadura Road, Galledandugoda, Horana.",
    Jaffna: "No.79, Stanly Road, Jaffna.",
    Katugastota: "No.89, Kurunegala Road, Katugastota.",
    Kesbewa: "No. 53, Horana Road, Honnanthara, Kesbewa.",
    Kaduwela: "No. 509, Awissawella Road, Kaduwela.",
    Kekirawa: "A.M.Dissanayake Building, Thalawa Road, Kekirawa.",
    Kotahena: "No. 313, K B Christy Perera Mawatha, Colombo -13.",
    Kalutara: "No. 355/1A, Galle Road, Kalutara South.",
    Kilinochchi: "No.151, A9 Road, Kilinochchi.",
    Kurunegala: "No 257, Negombo Road, Kurunegala.",
    Kuliyapitiya: "No. 286, Madampe Road, Kuliyapitiya.",
    Kandy: "No. 192/1/1, Kotugodella Street, Kandy.",
    Kegalle: "No. 450 A, Kandy Road, Meepitiya, Kegalle.",
    Kohuwala: "No. 28, Sunethradevi Road, Kohuwala.",
    Kochchikade: "No. 163/B, Chilaw Road, Manaveriya, Kochchikade",
    Matugama: "No.39, Kaluthara Road, Mathugama.",
    Malabe: "No. 742 B, Thalamgama North, Malabe.",
    Mawathagama: "No.65, Kandy Road, Mawathagama.",
    Moratuwa: "No. 716, Galle Road, Idama, Moratuwa.",
    Maradana: "No.613, Maradana Road, Colombo 10.",
    Minuwangoda: "No. 52 E, Negombo Road, Minuwangoda.",
    Nelliyadi: "No.163, New Market View, Point Petro Road, Nelliady.",
    Neluwa: "Wickramasinghe Building, Pelawatte Road, Neluwa.",
    Nawalapitiya: "No.59, Ambagamuwa Road, Nawalapitiya.",
    Nittambuwa: "No. 550/1/12, Colombo Road, Nittambuwa.",
    Nikaweratiya: "No.91/1, Puttalam Road, Nikaweratiya.",
    Norochchole: "No. 67 Kalpitiya Road, Norochchole",
    Panadura: "No.128,128/1, Janapriya Mawatha, Panadura.",
    Polonnaruwa: "5/142, Thamasha Place, Polonnaruwa.",
    "Premier Center": "No 219, Dr N M Perera Mawatha, Colombo 08.",
    Pussellawa: "No.465, Nuwaraeliya Road, Pussellawa.",
    Puthukkudiyirippu: "Paranthan Road, Ward No.01, Puthukkudiyirippu.",
    Puttlam: "No. 146, Kurunegala Road, Puttlam.",
    Pelawatte: "No.114 A, Main Street, Battaramulla.",
    Ragala: "No. 87, Ragala Bazaar, Halgranoya.",
    Rathnapura: "No. 654 A, Colombo Road, Rathnapura.",
    Tangalle: "No.81.Main Street,Tangalle.",
    Thalawakele: "No.14/2, Kothmale Road, Thalawakele.",
    Thambutthegama: "No. 01, Rajina Junction, Thambutthegama.",
    Thissamaharama: "No. 19/6, Sagara Building, Palliyawatta, Tissamaharama.",
    Trincomalee: "No 266, Anuradhapura Junction, Kandy Road, Trincomalee.",
    Veyangoda: "No. 41, Nittambuwa Road, Veyangoda.",
    Vauniya: "No.18,20, 2nd Cross Street, Vavuniya.",
    Wellawatte: "No.329, Galle Road, Colombo 06.",
    Welimada: "No 40, Nuwaraeliya Road, Welimada.",
    Wennappuwa: "Lunuwila Junction, Chilaw Road, Wennappuwa.",
    Warakapola: "No.34, Kandy Road, Warakapola.",
    Kalawanchikudy: "Hospital Road, Kalawanchikudy",
    "Kurunegala City": "No.37,37/1, Puttalam Road, Kurunegala.",
    Weligama: "No.405, Matara Road, Weligama",
    "Head Office": "No 236, Galle Road, Colombo 03.",
    Manipay: "No 174, Jaffna Road, Manipay.",
};
const ntbBranches = {
    Kiribathgoda: "No.20 New Kandy Road, Kiribathgoda.",
    Gampaha: "No. 116, Colombo Road, Gampaha.",
    Jaela: "No.108, Negombo Road, Ja-Ela.",
    Kaduruwela: "No.245 H, Sawmill Junction, Kaduruwela, Polonnaruwa.",
    Karapitiya: "No 161 A, Hirimbura Cross Road, Karapitiya.",
    Maharagama: "No. 176, Lake Road, Maharagama.",
    Mahara: "No. 381/C, Kandy Road, Mahara, Kadawatha.",
    Kottawa: "No. 341, High Level Road, Pannipitiya, Kottawa.",
    Matara: "No. 531, Pamburana, Matara.",
    Nuwaraeliya: "No.36/1 & 36/2 Favorite Building, Nuwara-Eliya.",
    Horana: "No. 174, Rathnapura Road, City Branch, Horana.",
    Wattala: "No 120, Old Negombo Road, Wattala.",
    Negombo: "No. 36, Colombo Road, Negombo.",
    "Negombo City": "No.147, Rajapaksha Broadway, Negombo.",
    "Colombo City": "No 403, R A D Mel Mawatha, Colombo 3.",
    Dambulla: "No. 7 1 2, Anuradhapura Road, Dambulla.",
};
const branchData = { ...hnbBranches, ...ntbBranches };
const bankData = {
    "HNB(SITREK)": {
        recipient:
            "<strong>Ms. Radhi Dineshkanna (Relationship Manager)</strong><br>Hatton National Bank<br>479, T.B. Jaya Mawatha,<br>Colombo 10.",
        bankName: "HNB Head Office",
        accNo: "115010127730",
    },
    "HNB(Savings A/C)": {
        recipient: "<strong>Dear Sithumini,</strong>",
        bankName: "HNB Savings",
        accNo: "YOUR_SAVINGS_ACC_HERE",
    },
    "NTB(SITREK)": {
        recipient:
            "<strong>Mr. Hasantha Kariyawasam (Assistant Vice President)</strong><br>Nations Trust Bank PLC,<br>Millennium House 46/58,<br>Nawam Mawatha,<br>Colombo 2.",
        bankName: "NTB City Office",
        accNo: "001100056357",
    },
};
function normalizeDate(value) {
    if (!value) return "";
    let str = String(value).trim();
    if (!str) return "";
    if (str.includes("T")) str = str.split("T")[0];
    str = str.replaceAll("/", "-");
    let ymd = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (ymd) return `${ymd[1]}-${String(ymd[2]).padStart(2, "0")}-${String(ymd[3]).padStart(2, "0")}`;
    let dmy = str.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (dmy) return `${dmy[3]}-${String(dmy[2]).padStart(2, "0")}-${String(dmy[1]).padStart(2, "0")}`;
    return str;
}
function formatDisplayDate(value) {
    const d = normalizeDate(value);
    if (!d) return "____";
    const m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : d;
}
function parseAmount(val) {
    if (!val) return 0;
    return (
        parseFloat(
            String(val)
                .replace(/,/g, "")
                .replace(/[^0-9.-]/g, ""),
        ) || 0
    );
}
function money(value) {
    return "LKR " + Math.round(value || 0).toLocaleString("en-US");
}
function escapeHtml(value) {
    return String(value ?? "").replace(
        /[&<>'"]/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[c],
    );
}
async function apiGet(params = {}) {
    const url = new URL(GOOGLE_SCRIPT_URL);
    Object.keys(params).forEach(
        (k) => params[k] !== undefined && params[k] !== "" && url.searchParams.append(k, params[k]),
    );
    const response = await fetch(url.toString(), { method: "GET", cache: "no-store" });
    const json = await response.json();
    if (Array.isArray(json)) return { success: true, data: json };
    if (!json.success) throw new Error(json.message || "Backend request failed.");
    return json;
}
async function apiPost(payload) {
    const formData = new URLSearchParams();
    formData.append("jsonData", JSON.stringify(payload));
    const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: formData,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    const text = await response.text();
    let json;
    try {
        json = JSON.parse(text);
    } catch (e) {
        json = { success: text.toLowerCase().includes("success"), message: text };
    }
    if (!json.success) throw new Error(json.message || "Backend save failed.");
    return json;
}
function updateBranchList() {
    const bank = document.getElementById("bankSelector").value;
    const branchDropdown = document.getElementById("branchSelect");

    let targetList;

    if (bank === "HNB(Savings A/C)") {
        targetList = { ...hnbBranches, ...ntbBranches };
    } else if (bank === "NTB(SITREK)") {
        targetList = ntbBranches;
    } else {
        targetList = hnbBranches;
    }

    branchDropdown.innerHTML = '<option value="">-- Select Branch --</option>';

    Object.keys(targetList)
        .sort()
        .forEach((b) => {
            let o = document.createElement("option");
            o.value = b;
            o.innerText = b;
            branchDropdown.appendChild(o);
        });
}
function updateDeliveryStatusVisibility() {
    const bank = document.getElementById("bankSelector").value,
        statusGroup = document.getElementById("deliveryStatusGroup"),
        costGroup = document.getElementById("deliveryCostGroup"),
        status = document.getElementById("deliveryStatus"),
        cost = document.getElementById("deliveryCost");
    if (bank === "HNB(SITREK)" || bank === "NTB(SITREK)") {
        statusGroup.style.display = "flex";
        costGroup.style.display = "flex";
    } else {
        statusGroup.style.display = "none";
        costGroup.style.display = "none";
        status.value = "";
        cost.value = "";
        cost.readOnly = false;
    }
    updateDeliveryCostField();
}
function updateDeliveryCostField() {
    const bank = document.getElementById("bankSelector").value,
        status = document.getElementById("deliveryStatus").value,
        cost = document.getElementById("deliveryCost");
    if (!(bank === "HNB(SITREK)" || bank === "NTB(SITREK)")) {
        cost.value = "";
        cost.readOnly = false;
        return;
    }
    if (status === "Following Day") {
        cost.value = "3215.60";
        cost.readOnly = true;
    } else if (status === "Same Day") {
        cost.value = "";
        cost.readOnly = false;
        cost.placeholder = "Enter Same Day Cost";
    } else {
        cost.value = "";
        cost.readOnly = false;
        cost.placeholder = "Delivery Cost";
    }
}
function handleAmountInput() {
    let input = document.getElementById("amtNum"),
        wordsField = document.getElementById("amtWords"),
        rawValue = input.value.replace(/[^0-9]/g, "");
    if (rawValue === "") {
        input.value = "";
        wordsField.value = "";
        calculateNotes(0);
        return;
    }
    input.value = parseInt(rawValue, 10).toLocaleString("en-US");
    calculateNotes(rawValue);
    if (!userEditedWords) wordsField.value = numberToWords(rawValue) + " Rupees";
}
function calculateNotes(val) {
    let num = parseFloat(val);
    window.noteCount = !isNaN(num) ? Math.floor(num / 5000).toLocaleString() : "0";
}
function manualWordEdit() {
    userEditedWords = document.getElementById("amtWords").value.trim() !== "";
}
function numberToWords(amount) {
    let words = [];
    const units = [
        "",
        "One",
        "Two",
        "Three",
        "Four",
        "Five",
        "Six",
        "Seven",
        "Eight",
        "Nine",
        "Ten",
        "Eleven",
        "Twelve",
        "Thirteen",
        "Fourteen",
        "Fifteen",
        "Sixteen",
        "Seventeen",
        "Eighteen",
        "Nineteen",
    ];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
    const scales = ["", "Thousand", "Million", "Billion"];
    let num = parseInt(amount, 10);
    if (num === 0) return "Zero";
    let i = 0;
    while (num > 0) {
        if (num % 1000 !== 0) {
            let chunk = num % 1000,
                chunkWords = [];
            if (Math.floor(chunk / 100) > 0) chunkWords.push(units[Math.floor(chunk / 100)], "Hundred");
            let rem = chunk % 100;
            if (rem > 0) {
                if (rem < 20) chunkWords.push(units[rem]);
                else {
                    chunkWords.push(tens[Math.floor(rem / 10)]);
                    if (rem % 10 > 0) chunkWords.push(units[rem % 10]);
                }
            }
            if (scales[i]) chunkWords.push(scales[i]);
            words.unshift(chunkWords.join(" "));
        }
        num = Math.floor(num / 1000);
        i++;
    }
    return words.join(" ").trim();
}
function updateVGap(v) {
    document.getElementById("vGapValue").innerText = v;
    document.getElementById("topSpacer").style.height = v + "cm";
}
function updateHGap(v) {
    document.getElementById("hGapValue").innerText = v;
    document.getElementById("alignmentWrapper").style.paddingLeft = v + "cm";
}
function updateHeadLineGap(v) {
    document.getElementById("headLineGapValue").innerText = v;
    document.getElementById("headLineSpacer").style.height = v + "px";
}
function updateLocContactGap(v) {
    document.getElementById("locContactGapValue").innerText = v;
    document.getElementById("locContactSpacer").style.height = v + "px";
}
function updateSigGap(v) {
    document.getElementById("sigGapValue").innerText = v;
    document.getElementById("sigSpacer").style.height = v + "px";
}
function generateLetter() {
    const bank = document.getElementById("bankSelector").value,
        b = document.getElementById("branchSelect").value;
    if (!b) {
        alert("Please select a branch.");
        return;
    }
    document.getElementById("bankRecipient").innerHTML = bankData[bank].recipient;
    document.getElementById("outBankName").innerText = bankData[bank].bankName;
    document.getElementById("outAccNo").innerText = bankData[bank].accNo;
    document.getElementById("outReqNo").innerText = document.getElementById("reqNo").value || "____";
    document.getElementById("outRDate").innerText = formatDisplayDate(document.getElementById("rDate").value);
    document.getElementById("outDDate").innerText = formatDisplayDate(document.getElementById("dDate").value);
    document.getElementById("outDDate2").innerText = formatDisplayDate(document.getElementById("dDate").value);
    document.getElementById("outAddress").innerText = branchData[b] || "____";
    let aN = document.getElementById("amtNum").value,
        aW = document.getElementById("amtWords").value;
    ["outBranch", "outBranch2", "outBranch3"].forEach((i) => (document.getElementById(i).innerText = b));
    ["outAmtWords", "outAmtWords2"].forEach((i) => (document.getElementById(i).innerText = aW));
    ["outAmtNum", "outAmtNum2", "outAmtNum3"].forEach((i) => (document.getElementById(i).innerText = aN));
    document.getElementById("outCashCount").innerText = window.noteCount;
    document.getElementById("mailOutput").style.display = "none";
    document.getElementById("letterOutput").style.display = "block";
    document.getElementById("printBtn").style.display = "block";
    document.getElementById("letterOutput").scrollIntoView({ behavior: "smooth" });
}
function generateMail() {
    const bankKey = document.getElementById("bankSelector").value,
        b = document.getElementById("branchSelect").value,
        req = document.getElementById("reqNo").value || "____",
        amtVal = document.getElementById("amtNum").value,
        amtWords = document.getElementById("amtWords").value,
        dInput = document.getElementById("dDate").value;
    let smartDate = "____",
        formattedDate = "";
    if (dInput) {
        const deliveryKey = normalizeDate(dInput),
            todayKey = normalizeDate(new Date().toLocaleDateString("en-CA"));
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowKey = normalizeDate(tomorrow.toLocaleDateString("en-CA"));
        formattedDate = " (" + formatDisplayDate(deliveryKey) + ")";
        if (deliveryKey === todayKey) smartDate = "today";
        else if (deliveryKey === tomorrowKey) smartDate = "tomorrow";
        else {
            smartDate = formatDisplayDate(deliveryKey);
            formattedDate = "";
        }
    }
    let cleanNum = parseAmount(amtVal),
        shortAmt = cleanNum ? parseFloat((cleanNum / 1000000).toFixed(2)) + " Mn" : amtVal;
    const reqShort = req.split("/").pop();
    let mailContent = bankKey.includes("Savings")
        ? `<p><strong>Cash Transfer ${shortAmt} to the MI ${escapeHtml(b)} Branch Via HNB-${escapeHtml(reqShort)}</strong></p><p>Dear Sithumini,</p><p>Please make necessary arrangements to transfer funds valued ${escapeHtml(amtWords)} (${escapeHtml(amtVal)}) only to the MI ${escapeHtml(b)} branch via HNB Savings Account ${smartDate}${formattedDate}.</p>`
        : `<p><strong>Cash Delivery [${escapeHtml(shortAmt)}] to MI ${escapeHtml(b)} Branch Via Sitrek-${escapeHtml(reqShort)}</strong></p><p>Please be informed that arrangements have been finalized to deliver LKR ${escapeHtml(amtVal)} (${escapeHtml(amtWords)}) to the MI ${escapeHtml(b)} Branch via Sitrek ${smartDate}.</p>`;
    document.getElementById("letterOutput").style.display = "none";
    document.getElementById("printBtn").style.display = "none";
    const mailBox = document.getElementById("mailOutput");
    mailBox.innerHTML = mailContent + "<p>Best regards,</p>";
    mailBox.style.display = "block";
    mailBox.scrollIntoView({ behavior: "smooth" });
}
async function exportFullBackendData(e) {
    const btn = (e && e.target) || document.querySelector(".btn-excel"),
        originalBtnText = btn ? btn.innerText : "Export Master Data (Full Backend)";
    if (btn) {
        btn.innerText = "Downloading...";
        btn.disabled = true;
    }
    try {
        const result = await apiGet(),
            allData = result.data || [];
        if (!allData.length) {
            alert("No data found in Google Sheet.");
            return;
        }
        const cleanedData = allData.map((row) => {
            const newRow = {};
            Object.keys(row).forEach((key) => {
                const val = row[key];
                newRow[key] = key.toLowerCase().includes("date") ? normalizeDate(val) : val;
            });
            return newRow;
        });
        const worksheet = XLSX.utils.json_to_sheet(cleanedData);
        Object.keys(worksheet).forEach((cell) => {
            if (cell.startsWith("!")) return;
            const value = worksheet[cell].v;
            if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) worksheet[cell].t = "s";
        });
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Master Records");
        const today = normalizeDate(new Date().toLocaleDateString("en-CA"));
        XLSX.writeFile(workbook, `MI_Master_Backend_Report_${today}.xlsx`);
    } catch (err) {
        console.error(err);
        alert("Error fetching data: " + err.message);
    } finally {
        if (btn) {
            btn.innerText = originalBtnText;
            btn.disabled = false;
        }
    }
}
async function fetchLiveDashboard() {
    const statusEl = document.getElementById("dbStatus"),
        bodyEl = document.getElementById("dbBody");
    statusEl.innerText = "Syncing...";
    try {
        const result = await apiGet(),
            data = result.data || [];
        bodyEl.innerHTML = "";
        data.slice()
            .reverse()
            .slice(0, 15)
            .forEach((row) => {
                const req = row["Request No"] || row["reqNo"] || "N/A",
                    rec = row["Receipt Number"] || row["Receipt No"] || row["receiptNo"] || "",
                    isCompleted = String(rec).trim() !== "";
                bodyEl.innerHTML += `<tr><td>${escapeHtml(row["Bank"] || row["Method"] || "N/A")}</td><td><strong>${escapeHtml(req)}</strong></td><td>${escapeHtml(row["Branch"] || "N/A")}</td><td>${escapeHtml(row["Amount"] || "N/A")}</td><td>${escapeHtml(rec || "---")}</td><td><span class="status-pill ${isCompleted ? "completed" : "pending"}">${isCompleted ? "Completed" : "Pending"}</span></td></tr>`;
            });
        document.getElementById("dbContainer").style.display = data.length ? "block" : "none";
        statusEl.innerText = data.length ? "Updated: " + new Date().toLocaleTimeString() : "No records found.";
    } catch (e) {
        console.error(e);
        statusEl.innerText = "Error syncing: " + e.message;
    }
}
function sendToBackend() {
    const bank = document.getElementById("bankSelector").value,
        reqNo = document.getElementById("reqNo").value.trim(),
        branch = document.getElementById("branchSelect").value,
        amount = document.getElementById("amtNum").value.trim(),
        deliveryStatus = document.getElementById("deliveryStatus").value,
        deliveryCost = document.getElementById("deliveryCost").value.trim();
    if (!reqNo || !branch || !amount) {
        alert("Please enter Request No, Branch, and Amount.");
        return;
    }
    if (bank === "HNB(SITREK)" || bank === "NTB(SITREK)") {
        if (!deliveryStatus) {
            alert("Please select Delivery Status: Same Day or Following Day.");
            return;
        }
        if (!deliveryCost) {
            alert("Please enter Delivery Cost.");
            return;
        }
        if (isNaN(parseFloat(deliveryCost.replace(/,/g, "")))) {
            alert("Delivery Cost must be a valid number.");
            return;
        }
    }
    pendingData = {
        action: "CREATE",
        time: new Date().toLocaleString(),
        method: bank,
        reqNo: reqNo,
        branch: branch,
        letterDate: normalizeDate(document.getElementById("rDate").value),
        deliveryDate: normalizeDate(document.getElementById("dDate").value),
        deliveryStatus: deliveryStatus,
        deliveryCost: deliveryCost,
        amount: amount,
        receiptNo: "",
        receiptDate: "",
        receiptAccount: "",
    };
    document.getElementById("pendingReqDisplay").innerText = reqNo;
    document.getElementById("adminSection").style.display = "block";
    document.getElementById("loginFields").style.display = "flex";
    document.getElementById("approvalArea").style.display = "none";
    document.getElementById("adminSection").scrollIntoView({ behavior: "smooth" });
}
function adminLogin() {
    if (document.getElementById("adminPass").value === ADMIN_PASSWORD) {
        document.getElementById("loginFields").style.display = "none";
        document.getElementById("approvalArea").style.display = "block";
    } else alert("Wrong password!");
}
async function approveRecord() {
    const btn = document.getElementById("finalApproveBtn");
    btn.innerText = "Saving...";
    btn.disabled = true;
    try {
        const result = await apiPost(pendingData);
        alert(result.message || "Record saved successfully!");
        document.getElementById("adminSection").style.display = "none";
        document.getElementById("adminPass").value = "";
        fetchLiveDashboard();
        loadAnalytics();
    } catch (e) {
        console.error(e);
        alert("Save failed: " + e.message);
    } finally {
        btn.innerText = "Confirm & Save";
        btn.disabled = false;
    }
}
async function updateReceiptBackend() {
    const reqNo = document.getElementById("updateReqNo").value.trim(),
        receiptNo = document.getElementById("updateReceiptNo").value.trim(),
        receiptDate = normalizeDate(document.getElementById("updateReceiptDate").value),
        receiptAccount = document.getElementById("updateReceiptAcc").value.trim();
    if (!reqNo || !receiptNo || !receiptDate || !receiptAccount) {
        alert("Please fill Request No, Receipt Number, Receipted Date, and Receipted Account.");
        return;
    }
    const payload = {
        action: "UPDATE_RECEIPT",
        method: document.getElementById("updateBank").value,
        reqNo: reqNo,
        receiptNo: receiptNo,
        receiptDate: receiptDate,
        receiptAccount: receiptAccount,
    };
    try {
        const result = await apiPost(payload);
        alert(result.message || "Receipt updated successfully!");
        document.getElementById("updateReqNo").value = "";
        document.getElementById("updateReceiptNo").value = "";
        document.getElementById("updateReceiptDate").value = "";
        document.getElementById("updateReceiptAcc").value = "";
        fetchLiveDashboard();
        loadAnalytics();
    } catch (e) {
        console.error(e);
        alert("Update failed: " + e.message);
    }
}
async function loadAnalytics() {
    try {
        const fromDate = normalizeDate(document.getElementById("fromDate").value),
            toDate = normalizeDate(document.getElementById("toDate").value),
            result = await apiGet({ action: "ANALYTICS", fromDate, toDate }),
            data = result.data || [],
            analytics = result.analytics || buildClientAnalytics(data, fromDate, toDate);
        updateKpis(analytics);
        renderCharts(analytics);
        renderPendingRows(analytics.pendingRows || []);
    } catch (e) {
        console.error(e);
        alert("Analytics loading failed: " + e.message);
    }
}
function buildClientAnalytics(data, fromDate, toDate) {
    const filtered = data.filter((row) => {
        const rowDate = normalizeDate(row["Delivery Date"] || row["deliveryDate"] || "");
        if (!rowDate) return false;
        if (fromDate && rowDate < fromDate) return false;
        if (toDate && rowDate > toDate) return false;
        return true;
    });
    const dailyTotals = {},
        bankTotals = {},
        branchTotals = {},
        pendingRows = [];
    let totalAmount = 0,
        pending = 0,
        completed = 0,
        highestRequest = { amount: 0, reqNo: "", branch: "", bank: "" };
    filtered.forEach((row) => {
        const amount = parseAmount(row["Amount"]),
            date = normalizeDate(row["Delivery Date"] || row["deliveryDate"] || "") || "Unknown",
            bank = row["Bank"] || row["Method"] || "Unknown",
            branch = row["Branch"] || "Unknown",
            receipt = row["Receipt Number"] || row["Receipt No"] || row["receiptNo"] || "";
        totalAmount += amount;
        dailyTotals[date] = (dailyTotals[date] || 0) + amount;
        bankTotals[bank] = (bankTotals[bank] || 0) + amount;
        branchTotals[branch] = (branchTotals[branch] || 0) + amount;
        if (String(receipt).trim()) completed++;
        else {
            pending++;
            pendingRows.push(row);
        }
        if (amount > highestRequest.amount) highestRequest = { amount, reqNo: row["Request No"] || "", branch, bank };
    });
    const topBranches = Object.entries(branchTotals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([branch, amount]) => ({ branch, amount }));
    return {
        totalRequests: filtered.length,
        totalAmount,
        pending,
        completed,
        pendingAmount: pendingRows.reduce((s, r) => s + parseAmount(r.Amount), 0),
        averageAmount: filtered.length ? totalAmount / filtered.length : 0,
        completionRate: filtered.length ? completed / filtered.length : 0,
        highestRequest,
        dailyTotals,
        bankTotals,
        branchTotals,
        topBranches,
        pendingRows: pendingRows.slice(0, 25),
    };
}
function updateKpis(a) {
    document.getElementById("kpiRequests").innerText = Number(a.totalRequests || 0).toLocaleString();
    document.getElementById("kpiAmount").innerText = money(a.totalAmount || 0);
    document.getElementById("kpiPending").innerText = Number(a.pending || 0).toLocaleString();
    document.getElementById("kpiCompleted").innerText = Number(a.completed || 0).toLocaleString();
    document.getElementById("kpiPendingAmount").innerText = money(a.pendingAmount || 0);
    document.getElementById("kpiAverage").innerText = money(a.averageAmount || 0);
    document.getElementById("kpiRate").innerText = Math.round((a.completionRate || 0) * 100) + "%";
    document.getElementById("kpiHighest").innerText = money(a.highestRequest ? a.highestRequest.amount : 0);
}
function renderCharts(a) {
    if (dailyChartInstance) dailyChartInstance.destroy();
    if (bankChartInstance) bankChartInstance.destroy();
    if (branchChartInstance) branchChartInstance.destroy();
    const sortedDates = Object.keys(a.dailyTotals || {}).sort();
    dailyChartInstance = new Chart(document.getElementById("dailyChart"), {
        type: "line",
        data: {
            labels: sortedDates,
            datasets: [
                {
                    label: "Daily Cash Demand",
                    data: sortedDates.map((d) => a.dailyTotals[d]),
                    borderWidth: 3,
                    tension: 0.3,
                    fill: false,
                },
            ],
        },
        options: {
            responsive: true,
            plugins: { title: { display: true, text: "Daily Cash Demand Trend" } },
            scales: { y: { beginAtZero: true } },
        },
    });
    const bankLabels = Object.keys(a.bankTotals || {});
    bankChartInstance = new Chart(document.getElementById("bankChart"), {
        type: "bar",
        data: {
            labels: bankLabels,
            datasets: [{ label: "Bank-wise Totals", data: bankLabels.map((b) => a.bankTotals[b]), borderWidth: 1 }],
        },
        options: {
            responsive: true,
            plugins: { title: { display: true, text: "Bank-wise Cash Distribution" } },
            scales: { y: { beginAtZero: true } },
        },
    });
    const topBranches = a.topBranches || [];
    branchChartInstance = new Chart(document.getElementById("branchChart"), {
        type: "pie",
        data: { labels: topBranches.map((x) => x.branch), datasets: [{ data: topBranches.map((x) => x.amount) }] },
        options: { responsive: true, plugins: { title: { display: true, text: "Top 10 Branch Demand" } } },
    });
}
function renderPendingRows(rows) {
    const body = document.getElementById("pendingAnalyticsBody");
    if (!body) return;
    body.innerHTML = "";
    if (!rows.length) {
        body.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#777;">No pending receipts found.</td></tr>`;
        return;
    }
    rows.forEach((row) => {
        body.innerHTML += `<tr><td><strong>${escapeHtml(row["Request No"] || "")}</strong></td><td>${escapeHtml(row["Bank"] || row["Method"] || "")}</td><td>${escapeHtml(row["Branch"] || "")}</td><td>${escapeHtml(normalizeDate(row["Delivery Date"] || ""))}</td><td>${escapeHtml(row["Amount"] || "")}</td></tr>`;
    });
}
async function exportDeliveryCostMonthEndReport() {
    try {
        const result = await apiGet(),
            allData = result.data || [];
        if (!allData.length) {
            alert("No backend data found.");
            return;
        }
        const monthInput = prompt("Enter month for report in YYYY-MM format, example: 2026-05");
        if (!monthInput || !/^\d{4}-\d{2}$/.test(monthInput)) {
            alert("Invalid month format. Use YYYY-MM.");
            return;
        }
        const targetRows = allData.filter((row) => {
            const bank = row["Bank"] || row["Method"] || "",
                deliveryDate = normalizeDate(row["Delivery Date"] || "");
            return (bank === "HNB(SITREK)" || bank === "NTB(SITREK)") && deliveryDate.startsWith(monthInput);
        });
        if (!targetRows.length) {
            alert("No HNB(SITREK) or NTB(SITREK) delivery cost records found for " + monthInput);
            return;
        }
        let followingDayCount = 0,
            sameDayCount = 0,
            followingDayCost = 0,
            sameDayCost = 0;
        const detailRows = targetRows.map((row) => {
            const status = row["Delivery Status"] || "",
                cost = parseFloat(String(row["Delivery Cost"] || "0").replace(/,/g, "")) || 0;
            if (status === "Following Day") {
                followingDayCount++;
                followingDayCost += cost;
            }
            if (status === "Same Day") {
                sameDayCount++;
                sameDayCost += cost;
            }
            return {
                Bank: row["Bank"] || "",
                "Request No": row["Request No"] || "",
                Branch: row["Branch"] || "",
                "Delivery Date": normalizeDate(row["Delivery Date"] || ""),
                "Delivery Status": status,
                "Delivery Cost": cost,
                Amount: row["Amount"] || "",
                "Receipt Number": row["Receipt Number"] || "",
            };
        });
        const summaryRows = [
            { Description: "Following Day Count", Value: followingDayCount },
            { Description: "Following Day Total Cost", Value: followingDayCost },
            { Description: "Same Day Count", Value: sameDayCount },
            { Description: "Same Day Total Cost", Value: sameDayCost },
            { Description: "Grand Total Delivery Cost", Value: followingDayCost + sameDayCost },
        ];
        const workbook = XLSX.utils.book_new(),
            summarySheet = XLSX.utils.json_to_sheet(summaryRows),
            detailSheet = XLSX.utils.json_to_sheet(detailRows);
        XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
        XLSX.utils.book_append_sheet(workbook, detailSheet, "Details");
        XLSX.writeFile(workbook, `Delivery_Cost_Month_End_Report_${monthInput}.xlsx`);
    } catch (err) {
        console.error(err);
        alert("Month-End Delivery Cost Report failed: " + err.message);
    }
}
function setThemeMode(mode, btn) {
    document.body.classList.toggle("dark-mode", mode === "dark");
    document.querySelectorAll(".design-toolbar .design-pill").forEach((b) => {
        if (b.innerText === "Light" || b.innerText === "Dark") b.classList.remove("active");
    });
    if (btn) btn.classList.add("active");
    localStorage.setItem("mi_theme_mode", mode);
    showToast("Theme changed to " + mode + " mode");
}
function toggleCompactMode(btn) {
    document.body.classList.toggle("compact-mode");
    if (btn) btn.classList.toggle("active");
    localStorage.setItem("mi_compact_mode", document.body.classList.contains("compact-mode") ? "yes" : "no");
    showToast(document.body.classList.contains("compact-mode") ? "Compact mode enabled" : "Compact mode disabled");
}
function setAccentColor(color) {
    document.documentElement.style.setProperty("--accent", color);
    localStorage.setItem("mi_accent_color", color);
    showToast("Accent color updated");
}
function quickJump(section) {
    if (!section) return;
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}
function applyUiOption(option) {
    const boxes = document.querySelectorAll(".chart-box");
    if (option === "hideCharts") boxes.forEach((box) => (box.style.display = "none"));
    if (option === "showCharts") boxes.forEach((box) => (box.style.display = "block"));
    if (option === "largeText") document.body.style.fontSize = "16px";
    if (option === "normalText") document.body.style.fontSize = "";
    if (option) showToast("UI option applied");
}
function showToast(message) {
    let toast = document.getElementById("uiToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "uiToast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.style.display = "block";
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => (toast.style.display = "none"), 2200);
}
function restoreUiPreferences() {
    const theme = localStorage.getItem("mi_theme_mode"),
        compact = localStorage.getItem("mi_compact_mode"),
        accent = localStorage.getItem("mi_accent_color");
    if (theme === "dark") document.body.classList.add("dark-mode");
    if (compact === "yes") document.body.classList.add("compact-mode");
    if (accent) {
        document.documentElement.style.setProperty("--accent", accent);
        const picker = document.getElementById("accentPicker");
        if (picker) picker.value = accent;
    }
}
window.addEventListener("load", () => {
    restoreUiPreferences();
    updateBranchList();
    updateDeliveryStatusVisibility();
    fetchLiveDashboard();
});
