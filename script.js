//your code here
// Function to verify if the box meets requirements
function verifyBoxModel() {
    const box = document.getElementById('box-model');
    const style = window.getComputedStyle(box);

    console.log("--- Box Model Verification ---");
    console.log("Width:", style.width);         // Should be 300px
    console.log("Padding:", style.padding);     // Should be 50px
    console.log("Border:", style.borderWidth);  // Should be 15px
    console.log("Margin:", style.margin);       // Should be 20px
    console.log("Background Color:", style.backgroundColor);
}

// Run verification on load
window.onload = verifyBoxModel;