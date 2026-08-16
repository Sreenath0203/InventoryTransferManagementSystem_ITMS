document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    if (!form) {
        console.error("Transfer form not found.");
        return;
    }

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const itemName = document.getElementById("item_name").value.trim();
        const quantity = Number(document.getElementById("quantity").value);
        const sourceLocation = document.getElementById("source_location").value;
        const destinationLocation = document.getElementById("dest_location").value;
        const transferDate = document.getElementById("transfer_date").value;

        if (!itemName) {
            alert("Please enter an item name.");
            return;
        }

        if (!quantity || quantity < 1) {
            alert("Please enter a valid quantity.");
            return;
        }

        if (!sourceLocation) {
            alert("Please select a source location.");
            return;
        }

        if (!destinationLocation) {
            alert("Please select a destination location.");
            return;
        }

        if (sourceLocation === destinationLocation) {
            alert("Source and destination cannot be the same.");
            return;
        }

        if (!transferDate) {
            alert("Please select a transfer date.");
            return;
        }

        const transferData = {
            itemName: itemName,
            quantity: quantity,
            sourceLocation: getLocationName(sourceLocation),
            destinationLocation: getLocationName(destinationLocation),
            transferDate: transferDate,
            status: "PENDING"
        };

        console.log("Sending transfer to backend:", transferData);

        const submitButton = form.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.innerHTML = `
            <span class="material-symbols-outlined text-[20px] animate-spin">
                progress_activity
            </span>
            Creating...
        `;

        try {

            const response = await fetch(
                "http://localhost:8080/api/transfers",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(transferData)
                }
            );

            if (!response.ok) {

                let errorMessage = "Failed to create transfer.";

                try {
                    const errorData = await response.json();
                    console.error("Backend error:", errorData);

                    if (errorData.message) {
                        errorMessage = errorData.message;
                    }
                } catch {
                    console.error("HTTP error:", response.status);
                }

                throw new Error(errorMessage);
            }

            const createdTransfer = await response.json();

            console.log(
                "Transfer created successfully:",
                createdTransfer
            );

            alert(
                `Transfer created successfully!\nTransfer ID: ${
                    createdTransfer.transferId ?? createdTransfer.id ?? "Created"
                }`
            );

            window.location.href = "dashboard.html";

        } catch (error) {

            console.error("Create transfer failed:", error);

            alert(
                "Could not create transfer.\n\n" +
                error.message +
                "\n\nMake sure the Spring Boot backend is running."
            );

            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
        }
    });


    function getLocationName(value) {

        const locations = {
            wh1: "Warehouse A",
            wh2: "Warehouse B",
            store1: "Warehouse C"
        };

        return locations[value] || value;
    }

});
