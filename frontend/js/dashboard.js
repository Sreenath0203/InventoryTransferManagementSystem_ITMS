```javascript
document.addEventListener("DOMContentLoaded", async () => {

    try {

        console.log("Loading transfers from backend...");

        const transfers = await getAllTransfers();

        console.log("Transfers from backend:", transfers);

        updateDashboard(transfers);

        updateRecentTransfers(transfers);

        updateCharts(transfers);

    } catch (error) {

        console.error("Dashboard loading failed:", error);

        showDashboardError(error.message);

    }

});


/*
|--------------------------------------------------------------------------
| Dashboard Statistics
|--------------------------------------------------------------------------
*/

function updateDashboard(transfers) {

    if (!Array.isArray(transfers)) {
        console.error("Invalid transfers data:", transfers);
        return;
    }


    const total = transfers.length;


    const pending = transfers.filter(
        transfer => normalizeStatus(transfer.status) === "PENDING"
    ).length;


    const inTransit = transfers.filter(
        transfer => normalizeStatus(transfer.status) === "IN_TRANSIT"
    ).length;


    const completed = transfers.filter(
        transfer => normalizeStatus(transfer.status) === "COMPLETED"
    ).length;


    const failed = transfers.filter(
        transfer => normalizeStatus(transfer.status) === "FAILED"
    ).length;


    /*
     * Dashboard metric cards
     *
     * Card order:
     * 0 = Total
     * 1 = Pending
     * 2 = In Transit
     * 3 = Completed
     * 4 = Failed
     */

    const cards = document.querySelectorAll(
        ".grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-5 > div"
    );


    if (cards.length >= 5) {

        cards[0].querySelector("h3").textContent = total;

        cards[1].querySelector("h3").textContent = pending;

        cards[2].querySelector("h3").textContent = inTransit;

        cards[3].querySelector("h3").textContent = completed;

        cards[4].querySelector("h3").textContent = failed;

    }


    console.log("Dashboard statistics:", {
        total,
        pending,
        inTransit,
        completed,
        failed
    });

}


/*
|--------------------------------------------------------------------------
| Recent Transfers Table
|--------------------------------------------------------------------------
*/

function updateRecentTransfers(transfers) {

    const tbody = document.querySelector("table tbody");


    if (!tbody) {

        console.error("Recent transfers table not found.");

        return;

    }


    tbody.innerHTML = "";


    if (!Array.isArray(transfers) || transfers.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td
                    colspan="6"
                    class="px-6 py-10 text-center text-on-surface-variant"
                >
                    No transfers found.
                </td>
            </tr>
        `;

        return;

    }


    /*
     * Sort by transferDate descending.
     * Newest transfer appears first.
     */

    const recentTransfers = [...transfers]
        .sort((a, b) => {

            const dateA = new Date(a.transferDate || 0);

            const dateB = new Date(b.transferDate || 0);

            return dateB - dateA;

        })
        .slice(0, 5);


    recentTransfers.forEach(transfer => {

        const row = document.createElement("tr");


        row.className =
            "hover:bg-surface-container-low transition-colors h-table-row-height group";


        const status = normalizeStatus(transfer.status);


        const statusClass = getStatusClass(status);


        const displayStatus = formatStatus(status);


        const transferId =
            transfer.transferId ??
            transfer.id ??
            "-";


        const itemName =
            transfer.itemName ??
            "-";


        const quantity =
            transfer.quantity ??
            "-";


        const source =
            transfer.sourceLocation ??
            "-";


        const destination =
            transfer.destinationLocation ??
            "-";


        const transferDate =
            transfer.transferDate ??
            "-";


        row.innerHTML = `

            <td class="px-6 py-3 font-medium text-on-surface font-mono text-sm">
                ${escapeHtml(transferId)}
            </td>


            <td class="px-6 py-3 text-on-surface font-body-md">

                <div class="font-medium">
                    ${escapeHtml(itemName)}
                </div>

                <div class="text-xs text-on-surface-variant mt-1">
                    Quantity: ${escapeHtml(quantity)}
                </div>

            </td>


            <td class="px-6 py-3 text-on-surface-variant text-sm">

                <div class="flex items-center gap-2">

                    <span>
                        ${escapeHtml(source)}
                    </span>

                    <span class="material-symbols-outlined text-[16px] text-outline">
                        arrow_right_alt
                    </span>

                    <span>
                        ${escapeHtml(destination)}
                    </span>

                </div>

            </td>


            <td class="px-6 py-3">

                <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClass}"
                >
                    ${displayStatus}
                </span>

            </td>


            <td class="px-6 py-3 text-on-surface-variant text-sm text-right font-mono">
                ${formatDate(transferDate)}
            </td>


            <td class="px-6 py-3 text-right">

                <button
                    class="text-outline hover:text-primary transition-colors"
                    onclick="viewTransfer(${transferId})"
                    title="View transfer"
                >

                    <span class="material-symbols-outlined text-[20px]">
                        visibility
                    </span>

                </button>

            </td>

        `;


        tbody.appendChild(row);

    });

}


/*
|--------------------------------------------------------------------------
| Status Chart
|--------------------------------------------------------------------------
*/

function updateCharts(transfers) {

    const counts = {

        pending: 0,

        inTransit: 0,

        completed: 0,

        failed: 0

    };


    transfers.forEach(transfer => {

        const status = normalizeStatus(transfer.status);


        if (status === "PENDING") {

            counts.pending++;

        }

        else if (status === "IN_TRANSIT") {

            counts.inTransit++;

        }

        else if (status === "COMPLETED") {

            counts.completed++;

        }

        else if (status === "FAILED") {

            counts.failed++;

        }

    });


    /*
     * Status Bar Chart
     */

    if (window.statusChart) {

        window.statusChart.data.datasets[0].data = [

            counts.pending,

            counts.inTransit,

            counts.completed,

            counts.failed

        ];

        window.statusChart.update();

    }


    /*
     * Trend chart
     *
     * For now the backend provides transferDate but
     * does not provide historical weekly/monthly totals.
     *
     * Therefore we calculate counts from the available
     * transferDate values.
     */

    updateTrendChart(transfers);

}


/*
|--------------------------------------------------------------------------
| Trend Chart
|--------------------------------------------------------------------------
*/

function updateTrendChart(transfers) {

    if (!window.trendChart) {

        return;

    }


    const grouped = {};


    transfers.forEach(transfer => {

        if (!transfer.transferDate) {

            return;

        }


        const date = transfer.transferDate;


        grouped[date] = (grouped[date] || 0) + 1;

    });


    const dates = Object.keys(grouped).sort();


    if (dates.length === 0) {

        return;

    }


    const labels = dates.map(date => formatDate(date));


    const values = dates.map(date => grouped[date]);


    window.trendChart.data.labels = labels;

    window.trendChart.data.datasets[0].data = values;

    window.trendChart.update();

}


/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

function normalizeStatus(status) {

    if (!status) {

        return "";

    }


    return status
        .toString()
        .trim()
        .toUpperCase()
        .replace(/ /g, "_");

}


function formatStatus(status) {

    if (!status) {

        return "Unknown";

    }


    return status
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/\b\w/g, character => character.toUpperCase());

}


function getStatusClass(status) {

    switch (status) {

        case "PENDING":

            return "bg-[#fef08a] text-[#854d0e]";


        case "IN_TRANSIT":

            return "bg-[#bfdbfe] text-[#1e40af]";


        case "COMPLETED":

            return "bg-[#bbf7d0] text-[#166534]";


        case "FAILED":

            return "bg-error-container text-on-error-container";


        default:

            return "bg-surface-container text-on-surface";

    }

}


function formatDate(dateValue) {

    if (!dateValue) {

        return "-";

    }


    /*
     * Your backend currently sends:
     *
     * 2026-08-15
     *
     * We display it as:
     *
     * Aug 15, 2026
     */

    const date = new Date(dateValue + "T00:00:00");


    if (isNaN(date.getTime())) {

        return dateValue;

    }


    return date.toLocaleDateString(
        "en-US",
        {
            year: "numeric",
            month: "short",
            day: "numeric"
        }
    );

}


/*
|--------------------------------------------------------------------------
| View Transfer
|--------------------------------------------------------------------------
*/

function viewTransfer(id) {

    if (!id) {

        return;

    }


    window.location.href =
        `transfer-details.html?id=${encodeURIComponent(id)}`;

}


/*
|--------------------------------------------------------------------------
| Dashboard Error
|--------------------------------------------------------------------------
*/

function showDashboardError(message) {

    const main = document.querySelector("main");


    if (!main) {

        return;

    }


    const existing = document.getElementById("dashboard-error");


    if (existing) {

        existing.remove();

    }


    const errorBox = document.createElement("div");


    errorBox.id = "dashboard-error";


    errorBox.className =
        "mb-6 p-4 rounded-lg border border-red-200 bg-red-50 text-red-700";


    errorBox.innerHTML = `

        <div class="flex items-center gap-2">

            <span class="material-symbols-outlined">
                error
            </span>

            <div>

                <p class="font-semibold">
                    Unable to load dashboard data
                </p>

                <p class="text-sm mt-1">
                    ${escapeHtml(message || "Backend server is unavailable.")}
                </p>

            </div>

        </div>

    `;


    main.prepend(errorBox);

}


/*
|--------------------------------------------------------------------------
| HTML Safety
|--------------------------------------------------------------------------
*/

function escapeHtml(value) {

    if (value === null || value === undefined) {

        return "";

    }


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}
```
