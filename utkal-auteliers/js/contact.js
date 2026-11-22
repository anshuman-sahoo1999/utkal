/**
 * UTKAL AUTELIERS — CONTACT FORM CONTROLLER
 * Comprehensive client-side validation and transparent demo submission handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('projectInquiryForm');
  const demoNotice = document.getElementById('demoSubmissionNotice');

  if (!contactForm) return;

  const fields = {
    fullName: {
      el: document.getElementById('fullName'),
      errorEl: document.getElementById('fullNameError'),
      validate: (val) => val.trim().length >= 2,
      errorMsg: 'Please enter your full name (minimum 2 characters).'
    },
    email: {
      el: document.getElementById('email'),
      errorEl: document.getElementById('emailError'),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
      errorMsg: 'Please enter a valid email address.'
    },
    phone: {
      el: document.getElementById('phone'),
      errorEl: document.getElementById('phoneError'),
      validate: (val) => /^[\d\s+\-()]{8,16}$/.test(val.trim()),
      errorMsg: 'Please enter a valid telephone / mobile number.'
    },
    projectType: {
      el: document.getElementById('projectType'),
      errorEl: document.getElementById('projectTypeError'),
      validate: (val) => val !== '' && val !== null,
      errorMsg: 'Please select a project type.'
    },
    projectLocation: {
      el: document.getElementById('projectLocation'),
      errorEl: document.getElementById('projectLocationError'),
      validate: (val) => val.trim().length >= 2,
      errorMsg: 'Please specify the project location (city or region).'
    },
    budget: {
      el: document.getElementById('budget'),
      errorEl: document.getElementById('budgetError'),
      validate: (val) => val !== '' && val !== null,
      errorMsg: 'Please select an approximate budget range.'
    },
    projectDescription: {
      el: document.getElementById('projectDescription'),
      errorEl: document.getElementById('projectDescriptionError'),
      validate: (val) => val.trim().length >= 10,
      errorMsg: 'Please provide a brief description of your project vision (at least 10 characters).'
    }
  };

  // Real-time validation on input/change
  Object.keys(fields).forEach(key => {
    const item = fields[key];
    if (!item.el) return;

    const checkField = () => {
      const isValid = item.validate(item.el.value);
      if (!isValid) {
        item.el.classList.add('invalid');
        item.el.setAttribute('aria-invalid', 'true');
        if (item.errorEl) {
          item.errorEl.textContent = item.errorMsg;
          item.errorEl.classList.add('visible');
        }
      } else {
        item.el.classList.remove('invalid');
        item.el.removeAttribute('aria-invalid');
        if (item.errorEl) {
          item.errorEl.classList.remove('visible');
        }
      }
      return isValid;
    };

    item.el.addEventListener('blur', checkField);
    item.el.addEventListener('input', () => {
      if (item.el.classList.contains('invalid')) {
        checkField();
      }
    });
  });

  // Handle Form Submission
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    let firstInvalidField = null;

    Object.keys(fields).forEach(key => {
      const item = fields[key];
      if (!item.el) return;

      const isValid = item.validate(item.el.value);
      if (!isValid) {
        allValid = false;
        item.el.classList.add('invalid');
        item.el.setAttribute('aria-invalid', 'true');
        if (item.errorEl) {
          item.errorEl.textContent = item.errorMsg;
          item.errorEl.classList.add('visible');
        }
        if (!firstInvalidField) {
          firstInvalidField = item.el;
        }
      } else {
        item.el.classList.remove('invalid');
        item.el.removeAttribute('aria-invalid');
        if (item.errorEl) {
          item.errorEl.classList.remove('visible');
        }
      }
    });

    if (!allValid) {
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    // Success State: Display Demo Notice with Submitted Data Summary
    if (demoNotice) {
      const submittedName = fields.fullName.el.value.trim();
      const submittedType = fields.projectType.el.options[fields.projectType.el.selectedIndex].text;
      const submittedLoc = fields.projectLocation.el.value.trim();
      const submittedBudget = fields.budget.el.options[fields.budget.el.selectedIndex].text;

      demoNotice.innerHTML = `
        <div style="display:flex; align-items:flex-start; gap:1rem; margin-bottom:1rem;">
          <div style="width:36px; height:36px; border-radius:50%; background-color:var(--accent); color:#fff; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            <i class="fa-solid fa-check"></i>
          </div>
          <div>
            <h4 style="font-size:1.3rem; margin-bottom:0.25rem;">Form Validation Successful</h4>
            <p style="font-size:0.85rem; color:var(--accent); font-weight:600; text-transform:uppercase; letter-spacing:0.1em;">Frontend Interactive Demonstration Mode</p>
          </div>
        </div>
        <div style="background:rgba(255,255,255,0.7); padding:1.25rem; border:1px solid var(--border-light); margin-bottom:1.25rem; font-size:0.9rem;">
          <p style="margin-bottom:0.4rem;"><strong>Client:</strong> ${submittedName}</p>
          <p style="margin-bottom:0.4rem;"><strong>Project:</strong> ${submittedType} in ${submittedLoc}</p>
          <p style="margin-bottom:0.4rem;"><strong>Budget Tier:</strong> ${submittedBudget}</p>
        </div>
        <p style="font-size:0.88rem; color:var(--text-secondary); line-height:1.65; margin-bottom:1.25rem;">
          <strong>Notice:</strong> This is an interactive frontend demonstration. In accordance with the system architecture, no external server or database is attached; your inquiry has been validated completely in your browser and has not been transmitted or stored externally.
        </p>
        <button type="button" id="resetInquiryBtn" class="btn btn-outline" style="padding:0.6rem 1.4rem; font-size:0.78rem;">
          Submit Another Inquiry
        </button>
      `;

      demoNotice.classList.add('show');
      demoNotice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      // Disable inputs while showing success
      contactForm.style.display = 'none';

      const resetBtn = document.getElementById('resetInquiryBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          contactForm.reset();
          contactForm.style.display = 'block';
          demoNotice.classList.remove('show');
          demoNotice.innerHTML = '';
        });
      }
    }
  });
});
