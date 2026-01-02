(function ($) {
  'use strict';

  $(function () {
    const $steps = $(".slider-form");
    const $progress = $(".progress");
    const $nextBtns = $("button.next");
    const $reset = $(".reset");
    const $nameInput = $(".name");
    const $yourname = $(".yourname");
    const $feedback = $(".feedback");
    let currentStep = 0;

    function updateStep() {
      $steps.removeClass("active").eq(currentStep).addClass("active");
      $progress.css("width", ((currentStep) / ($steps.length - 1)) * 100 + "%");
    }

    updateStep();

    // Move to next step
    $nextBtns.on("click", function (e) {
      e.preventDefault();
      if (currentStep === 0) {
        const nameVal = $nameInput.val().trim();
        $yourname.text(nameVal === "" ? "Anonymous" : nameVal);
        currentStep++;
      } else if (currentStep === 1) {
        if (!$("input[name='condition']:checked").val()) {
          alert("Please select a rating!");
          return;
        }
        currentStep++;
      }
      updateStep();
    });

    // Final Submit
    $reset.on("click", function (e) {
      e.preventDefault();

      const nameVal = $yourname.text();
      const rating = $("input[name='condition']:checked").val() || "Not provided";
      const feedbackText = $feedback.val().trim() || "No feedback provided.";

      $(".overlay").addClass("active");
      $(".thank-popup").addClass("active");
      $(".thank-popup .summary").html(`
        <p><strong>Name:</strong> ${nameVal}</p>
        <p><strong>Rating:</strong> ${rating}</p>
        <p><strong>Feedback:</strong> ${feedbackText}</p>
      `);

      // Reset after delay
      setTimeout(() => {
        $(".overlay").removeClass("active");
        $(".thank-popup").removeClass("active");
        $nameInput.val("");
        $feedback.val("");
        $("input[name='condition']").prop("checked", false);
        currentStep = 0;
        updateStep();
      }, 2000);
    });
  });
})(jQuery);ś
