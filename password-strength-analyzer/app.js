// LockSync - Main Application Script

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // Constants & Vocabularies
    // -------------------------------------------------------------
    const WORD_LIST = [
        "amber", "anchor", "apricot", "aurora", "beacon", "binary", "blizzard", "breeze",
        "bridge", "canyon", "cascade", "castle", "cipher", "citadel", "copper", "crystal",
        "cyber", "delta", "dune", "echo", "eclipse", "equinox", "falcon", "forest",
        "fortress", "galaxy", "glacier", "harbor", "horizon", "jungle", "lagoon", "lunar",
        "marble", "matrix", "meadow", "meteor", "monolith", "mountain", "nebula", "nomad",
        "oasis", "ocean", "orbit", "phantom", "pioneer", "pixel", "prism", "quantum",
        "radar", "river", "rocket", "safari", "shadow", "shield", "solstice", "sonic",
        "summit", "sunset", "temple", "thunder", "valley", "velvet", "vortex", "voyager",
        "wizard", "zenith", "zephyr"
    ];

    const COMMON_PASSWORDS = [
        "123456", "password", "123456789", "qwerty", "12345678", "111111", "1234567890", 
        "1234567", "12345", "admin", "password123", "iloveyou", "computer", "security",
        "welcome", "letmein", "secret", "login", "signing", "pass123"
    ];

    // -------------------------------------------------------------
    // DOM Element Selections
    // -------------------------------------------------------------
    // Navigation
    const navItems = document.querySelectorAll(".nav-item");
    const tabPanels = document.querySelectorAll(".tab-panel");

    // Analyzer Panel
    const passwordInput = document.getElementById("password-input");
    const toggleVisibilityBtn = document.getElementById("btn-toggle-visibility");
    const strengthLabel = document.getElementById("strength-label");
    const strengthPercent = document.getElementById("strength-percent");
    const strengthFill = document.getElementById("strength-fill");
    const feedbackAlert = document.getElementById("feedback-alert");
    const feedbackText = document.getElementById("feedback-text");
    
    // Checklist
    const checkLength = document.getElementById("check-length");
    const checkUpper = document.getElementById("check-upper");
    const checkLower = document.getElementById("check-lower");
    const checkNumber = document.getElementById("check-number");
    const checkSymbol = document.getElementById("check-symbol");
    const checkUniqueness = document.getElementById("check-uniqueness");

    // Metrics
    const entropyValue = document.getElementById("entropy-value");
    const entropyBadge = document.getElementById("entropy-badge");
    const poolSizeVal = document.getElementById("pool-size-val");
    const crackOnline = document.getElementById("crack-online");
    const crackOffline = document.getElementById("crack-offline");
    const crackSuper = document.getElementById("crack-super");
    const optimizerContainer = document.getElementById("optimizer-container");
    const mutatedPasswordValue = document.getElementById("mutated-password-value");

    // Generator Panel
    const genTabChar = document.getElementById("tab-gen-char");
    const genTabPhrase = document.getElementById("tab-gen-phrase");
    const controlsChar = document.getElementById("controls-char");
    const controlsPhrase = document.getElementById("controls-phrase");
    
    const lengthSlider = document.getElementById("length-slider");
    const lengthVal = document.getElementById("length-val");
    const chkUpper = document.getElementById("chk-upper");
    const chkLower = document.getElementById("chk-lower");
    const chkDigits = document.getElementById("chk-digits");
    const chkSymbols = document.getElementById("chk-symbols");

    const wordsSlider = document.getElementById("words-slider");
    const wordsVal = document.getElementById("words-val");
    const separatorSelect = document.getElementById("separator-select");
    const chkPhraseCapitalize = document.getElementById("chk-phrase-capitalize");
    const chkPhraseNumber = document.getElementById("chk-phrase-number");

    const btnGenerate = document.getElementById("btn-generate");
    const genPasswordPlaceholder = document.getElementById("generated-password-placeholder");
    const genPasswordText = document.getElementById("generated-password-text");
    const btnCopyGenerated = document.getElementById("btn-copy-generated");

    // Database Simulator Panel
    const dbRegisterForm = document.getElementById("db-register-form");
    const dbUsernameInput = document.getElementById("db-username");
    const dbPasswordInput = document.getElementById("db-password");
    const toggleDbVisibilityBtn = document.getElementById("btn-toggle-db-visibility");
    const dbMessageBox = document.getElementById("db-message-box");
    const dbMessageText = document.getElementById("db-message-text");
    const dbTableBody = document.getElementById("db-table-body");
    const btnClearDb = document.getElementById("btn-clear-db");

    // Academy Panel Widgets
    const acadLenSlider = document.getElementById("acad-len");
    const acadLenVal = document.getElementById("acad-len-val");
    const academyChips = document.querySelectorAll(".chip");
    const acadEntropyResult = document.getElementById("acad-entropy-result");
    const acadDifficulty = document.getElementById("acad-difficulty");

    // General Toasts
    const toast = document.getElementById("toast");

    // State Variables
    let activeGeneratorType = "char"; // "char" or "phrase"

    // -------------------------------------------------------------
    // Tab Navigation Logic
    // -------------------------------------------------------------
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetTab = item.getAttribute("data-tab");
            
            navItems.forEach(nav => nav.classList.remove("active"));
            tabPanels.forEach(panel => panel.classList.remove("active"));

            item.classList.add("active");
            document.getElementById(`panel-${targetTab}`).classList.add("active");
        });
    });

    // -------------------------------------------------------------
    // General Toast System
    // -------------------------------------------------------------
    function showToast(message) {
        toast.textContent = message;
        toast.classList.remove("hide");
        toast.classList.add("show");
        
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => {
                toast.classList.add("hide");
            }, 400);
        }, 2200);
    }

    // -------------------------------------------------------------
    // Password Hiding / Showing
    // -------------------------------------------------------------
    function setupVisibilityToggle(inputEl, buttonEl) {
        buttonEl.addEventListener("click", () => {
            const isPassword = inputEl.type === "password";
            inputEl.type = isPassword ? "text" : "password";
            
            // Swap SVG icon paths between eye and eye-off
            if (isPassword) {
                buttonEl.innerHTML = `
                    <svg class="eye-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                `;
            } else {
                buttonEl.innerHTML = `
                    <svg class="eye-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                `;
            }
        });
    }

    setupVisibilityToggle(passwordInput, toggleVisibilityBtn);
    setupVisibilityToggle(dbPasswordInput, toggleDbVisibilityBtn);

    // -------------------------------------------------------------
    // Strength Evaluation Mathematics
    // -------------------------------------------------------------
    passwordInput.addEventListener("input", () => {
        analyzePassword(passwordInput.value);
    });

    function analyzePassword(password) {
        if (!password) {
            resetAnalyzerUI();
            return;
        }

        // 1. Gather pool and character counts
        let poolSize = 0;
        let hasLower = /[a-z]/.test(password);
        let hasUpper = /[A-Z]/.test(password);
        let hasNumber = /[0-9]/.test(password);
        let hasSpecial = /[^a-zA-Z0-9]/.test(password);

        if (hasLower) poolSize += 26;
        if (hasUpper) poolSize += 26;
        if (hasNumber) poolSize += 10;
        if (hasSpecial) poolSize += 32;

        poolSizeVal.textContent = poolSize;

        // Calculate raw Shannon Entropy: E = L * log2(Pool Size)
        const len = password.length;
        const entropy = poolSize > 0 ? len * (Math.log(poolSize) / Math.log(2)) : 0;
        
        entropyValue.innerHTML = `${Math.round(entropy)} <span class="unit">bits</span>`;

        // 2. Perform Heuristic Tests
        let warnings = [];
        
        // Checklist update
        updateChecklistItem(checkLength, len >= 12);
        updateChecklistItem(checkUpper, hasUpper);
        updateChecklistItem(checkLower, hasLower);
        updateChecklistItem(checkNumber, hasNumber);
        updateChecklistItem(checkSymbol, hasSpecial);

        // Sequence / Common Pattern detection
        let isUnique = true;
        
        // Common Passwords list check
        if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
            isUnique = false;
            warnings.push("This is an extremely common password that is cracked instantly in dictionary lists.");
        }

        // Sequential checks (e.g. 123, abc, qwe)
        const lowerPass = password.toLowerCase();
        if (hasSequentialPatterns(lowerPass)) {
            isUnique = false;
            warnings.push("Contains easy-to-guess keyboard sequences or alphabetical patterns.");
        }

        // Repetition check (e.g., aaaa or 1111)
        if (/(.)\1{2,}/.test(password)) {
            isUnique = false;
            warnings.push("Contains long strings of repeating characters.");
        }

        updateChecklistItem(checkUniqueness, isUnique);

        // Determine Strength Rating & Score
        // Base score calculated from entropy (max 100 entropy represents top tier)
        let strengthScore = Math.min(100, Math.round((entropy / 80) * 100));
        
        // Apply penalties for warnings
        if (!isUnique) {
            strengthScore = Math.max(10, strengthScore - 40);
        }

        // Length penalty
        if (len < 8) {
            strengthScore = Math.min(20, strengthScore);
        }

        // Render Strength Level
        let level = "Very Weak";
        let levelColor = "var(--strength-vweak)";
        
        if (strengthScore >= 85 && len >= 14 && isUnique && hasSpecial && hasNumber) {
            level = "Bulletproof";
            levelColor = "var(--strength-bulletproof)";
        } else if (strengthScore >= 70 && len >= 12 && isUnique) {
            level = "Strong";
            levelColor = "var(--strength-strong)";
        } else if (strengthScore >= 45) {
            level = "Fair";
            levelColor = "var(--strength-fair)";
        } else if (strengthScore >= 25) {
            level = "Weak";
            levelColor = "var(--strength-weak)";
        }

        strengthLabel.textContent = level;
        strengthLabel.style.color = levelColor;
        strengthPercent.textContent = `${strengthScore}%`;
        strengthFill.style.width = `${strengthScore}%`;
        strengthFill.style.backgroundColor = levelColor;

        // Render Warning Alert Panel
        if (warnings.length > 0) {
            feedbackText.textContent = warnings[0];
            feedbackAlert.className = "alert-box";
        } else if (len < 10) {
            feedbackText.textContent = "Recommended to make your password at least 12 characters long.";
            feedbackAlert.className = "alert-box";
        } else if (strengthScore < 50) {
            feedbackText.textContent = "Increase diversity by mixing uppercase, symbols, and numbers.";
            feedbackAlert.className = "alert-box";
        } else {
            feedbackAlert.className = "alert-box success";
            feedbackText.textContent = "Looking good! This password is secure and unique.";
        }

        // Hashing Badge
        entropyBadge.textContent = level;
        entropyBadge.style.backgroundColor = levelColor;

        // Calculate and format crack times
        calculateCrackTimes(entropy);

        // Mutation Suggestions
        if (strengthScore < 70) {
            optimizerContainer.classList.remove("hide");
            mutatedPasswordValue.textContent = generateSecureMutation(password);
        } else {
            optimizerContainer.classList.add("hide");
        }
    }

    function resetAnalyzerUI() {
        strengthLabel.textContent = "Empty";
        strengthLabel.style.color = "var(--text-secondary)";
        strengthPercent.textContent = "0%";
        strengthFill.style.width = "0%";
        strengthFill.style.backgroundColor = "var(--strength-empty)";
        feedbackAlert.className = "alert-box hide";
        entropyValue.innerHTML = `0 <span class="unit">bits</span>`;
        entropyBadge.textContent = "None";
        entropyBadge.style.backgroundColor = "var(--strength-empty)";
        poolSizeVal.textContent = "0";
        crackOnline.textContent = "Instant";
        crackOffline.textContent = "Instant";
        crackSuper.textContent = "Instant";
        optimizerContainer.classList.add("hide");

        // Clear checklists
        const lists = [checkLength, checkUpper, checkLower, checkNumber, checkSymbol, checkUniqueness];
        lists.forEach(item => {
            item.className = "check-item";
        });
    }

    function updateChecklistItem(element, isValid) {
        element.className = `check-item ${isValid ? 'valid' : 'invalid'}`;
    }

    function hasSequentialPatterns(str) {
        // Linear keyboard sequences
        const sequences = [
            "qwertyuiop", "asdfghjkl", "zxcvbnm",
            "1234567890", "abcdefghijklmnopqrstuvwxyz"
        ];
        
        if (str.length < 3) return false;
        
        for (let i = 0; i < str.length - 2; i++) {
            const chunk = str.substring(i, i + 3);
            for (const seq of sequences) {
                if (seq.includes(chunk) || seq.split("").reverse().join("").includes(chunk)) {
                    return true;
                }
            }
        }
        return false;
    }

    // Crack time math
    function calculateCrackTimes(entropy) {
        // Search space size S = 2^entropy
        const searchSpace = Math.pow(2, entropy);

        // Guesses per second
        const onlineRate = 10;
        const offlineRate = Math.pow(10, 9);
        const superRate = Math.pow(10, 12);

        // Average guesses to crack is 50% of search space (S/2)
        const avgGuesses = searchSpace / 2;

        crackOnline.textContent = formatCrackTime(avgGuesses / onlineRate);
        crackOffline.textContent = formatCrackTime(avgGuesses / offlineRate);
        crackSuper.textContent = formatCrackTime(avgGuesses / superRate);
    }

    function formatCrackTime(seconds) {
        if (seconds <= 0.1) return "Instant";
        if (seconds < 60) return `${Math.round(seconds)} seconds`;
        
        const minutes = seconds / 60;
        if (minutes < 60) return `${Math.round(minutes)} minutes`;

        const hours = minutes / 60;
        if (hours < 24) return `${Math.round(hours)} hours`;

        const days = hours / 24;
        if (days < 365) return `${Math.round(days)} days`;

        const years = days / 365;
        if (years < 1000) return `${Math.round(years)} years`;
        if (years < 1000000) return `${Math.round(years / 1000)}k years`;
        if (years < 1000000000) return `${Math.round(years / 1000000)}M years`;
        return "Centuries (Infinite)";
    }

    // -------------------------------------------------------------
    // Password Mutation (Secure Upgrade Suggestions)
    // -------------------------------------------------------------
    function generateSecureMutation(pass) {
        let mutated = pass;
        
        // 1. If very short, pad it
        if (mutated.length < 10) {
            // Append random characters
            const chars = "!@#$%^&*()_+";
            mutated += chars[Math.floor(Math.random() * chars.length)] + "Sec!";
        }

        // 2. Try simple uppercase capitalization on first char if missing
        if (!/[A-Z]/.test(mutated)) {
            mutated = mutated.charAt(0).toUpperCase() + mutated.slice(1);
        }

        // 3. Replace common letters with special variations slightly, or rather append tags
        if (!/[0-9]/.test(mutated)) {
            mutated += "92";
        }
        if (!/[^a-zA-Z0-9]/.test(mutated)) {
            mutated += "#";
        }

        // 4. Ensure it doesn't match common list directly by adding a random token suffix
        if (COMMON_PASSWORDS.includes(mutated.toLowerCase())) {
            mutated += "_XyZ";
        }

        return mutated;
    }

    // -------------------------------------------------------------
    // Cryptographically Secure Password Generator
    // -------------------------------------------------------------
    // Tab toggles in Generator Panel
    genTabChar.addEventListener("click", () => {
        activeGeneratorType = "char";
        genTabChar.classList.add("active");
        genTabPhrase.classList.remove("active");
        controlsChar.classList.remove("hide");
        controlsPhrase.classList.add("hide");
    });

    genTabPhrase.addEventListener("click", () => {
        activeGeneratorType = "phrase";
        genTabPhrase.classList.add("active");
        genTabChar.classList.remove("active");
        controlsPhrase.classList.remove("hide");
        controlsChar.classList.add("hide");
    });

    // Slider display synchronizers
    lengthSlider.addEventListener("input", () => {
        lengthVal.textContent = lengthSlider.value;
    });

    wordsSlider.addEventListener("input", () => {
        wordsVal.textContent = wordsSlider.value;
    });

    // Trigger Generation
    btnGenerate.addEventListener("click", () => {
        let password = "";
        
        if (activeGeneratorType === "char") {
            password = generateRandomKey();
        } else {
            password = generateRandomPhrase();
        }

        if (password) {
            genPasswordPlaceholder.classList.add("hide");
            genPasswordText.textContent = password;
            genPasswordText.classList.remove("hide");
            btnCopyGenerated.classList.remove("hide");
        }
    });

    // CSPRNG Random Character Key generator
    function generateRandomKey() {
        const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lowercase = "abcdefghijklmnopqrstuvwxyz";
        const digits = "0123456789";
        const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

        let pool = "";
        let requiredChars = [];

        if (chkUpper.checked) {
            pool += uppercase;
            requiredChars.push(getRandomCharFromString(uppercase));
        }
        if (chkLower.checked) {
            pool += lowercase;
            requiredChars.push(getRandomCharFromString(lowercase));
        }
        if (chkDigits.checked) {
            pool += digits;
            requiredChars.push(getRandomCharFromString(digits));
        }
        if (chkSymbols.checked) {
            pool += symbols;
            requiredChars.push(getRandomCharFromString(symbols));
        }

        if (pool === "") {
            showToast("Please check at least one character set.");
            return "";
        }

        const len = parseInt(lengthSlider.value);
        let password = "";

        // Fill remaining spaces
        const remainingLength = len - requiredChars.length;
        const array = new Uint32Array(remainingLength);
        window.crypto.getRandomValues(array);

        for (let i = 0; i < remainingLength; i++) {
            const index = array[i] % pool.length;
            password += pool.charAt(index);
        }

        // Insert required characters at random positions
        requiredChars.forEach(char => {
            const randPos = getRandomSecureInt(0, password.length);
            password = password.slice(0, randPos) + char + password.slice(randPos);
        });

        return password;
    }

    // CSPRNG Memorable Passphrase generator
    function generateRandomPhrase() {
        const numWords = parseInt(wordsSlider.value);
        const separator = separatorSelect.value;
        const capitalize = chkPhraseCapitalize.checked;
        const addNumber = chkPhraseNumber.checked;

        let selectedWords = [];
        
        // Generate cryptographic indices
        const array = new Uint32Array(numWords);
        window.crypto.getRandomValues(array);

        for (let i = 0; i < numWords; i++) {
            const index = array[i] % WORD_LIST.length;
            let word = WORD_LIST[index];
            if (capitalize) {
                word = word.charAt(0).toUpperCase() + word.slice(1);
            }
            selectedWords.push(word);
        }

        let passphrase = selectedWords.join(separator);

        if (addNumber) {
            const randNum = getRandomSecureInt(10, 99);
            passphrase += separator + randNum;
        }

        return passphrase;
    }

    // Helper CSPRNG methods
    function getRandomCharFromString(str) {
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        return str.charAt(array[0] % str.length);
    }

    function getRandomSecureInt(min, max) {
        // max is exclusive
        const range = max - min;
        if (range <= 0) return min;
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        return min + (array[0] % range);
    }

    // Clipboard Copy Triggers
    btnCopyGenerated.addEventListener("click", () => {
        copyTextToClipboard(genPasswordText.textContent);
    });

    // Hook up copy buttons on page
    document.querySelectorAll(".copy-trigger").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-copy-target");
            const value = document.getElementById(targetId).textContent;
            copyTextToClipboard(value);
        });
    });

    function copyTextToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast("Copied to clipboard!");
        }).catch(err => {
            console.error("Failed to copy: ", err);
        });
    }

    // -------------------------------------------------------------
    // Simulated Secure Database Logic (SHA-256 Hashing & Salting)
    // -------------------------------------------------------------
    let userDatabase = [];

    // Load initial entries from LocalStorage on mount
    function loadUserDatabase() {
        const stored = localStorage.getItem("locksync_users_db");
        if (stored) {
            try {
                userDatabase = JSON.parse(stored);
            } catch (e) {
                userDatabase = [];
            }
        }
        renderDatabaseTable();
    }

    // Save current db array to LocalStorage
    function saveUserDatabase() {
        localStorage.setItem("locksync_users_db", JSON.stringify(userDatabase));
        renderDatabaseTable();
    }

    // Convert string array buffer to Hex format
    function bufferToHex(buffer) {
        const byteArray = new Uint8Array(buffer);
        return Array.from(byteArray).map(byte => byte.toString(16).padStart(2, '0')).join('');
    }

    // Cryptographic Salting & SHA-256 Digest using Web Crypto API
    async function digestPassword(password, saltHex) {
        // Encode the payload concatenation: "password" + "salt"
        const encoder = new TextEncoder();
        const payload = encoder.encode(password + saltHex);
        
        // Hash it using native SHA-256 Web Crypto
        const hashBuffer = await crypto.subtle.digest("SHA-256", payload);
        return bufferToHex(hashBuffer);
    }

    // Generate random 16 character hex Salt
    function generateHexSalt() {
        const arr = new Uint8Array(8); // 8 bytes = 16 hex chars
        window.crypto.getRandomValues(arr);
        return bufferToHex(arr);
    }

    // Form Submit Handler (Register Account)
    dbRegisterForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const username = dbUsernameInput.value.trim();
        const password = dbPasswordInput.value;

        // Hide message
        dbMessageBox.className = "alert-box hide";

        if (username.length < 3) {
            showDbMessage("Username must be at least 3 characters long.", "error");
            return;
        }

        if (!password) {
            showDbMessage("Please provide a password to register.", "error");
            return;
        }

        // Enforce basic strength limits before saving
        // Calculate password entropy
        let poolSize = 0;
        if (/[a-z]/.test(password)) poolSize += 26;
        if (/[A-Z]/.test(password)) poolSize += 26;
        if (/[0-9]/.test(password)) poolSize += 10;
        if (/[^a-zA-Z0-9]/.test(password)) poolSize += 32;
        const entropy = password.length * (Math.log(poolSize || 1) / Math.log(2));

        if (entropy < 35 || password.length < 8) {
            showDbMessage("Weak Password. For safety, passwords must be 8+ characters with fair complexity (35+ bits of entropy).", "error");
            return;
        }

        // Find if user already exists
        const userIndex = userDatabase.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
        
        if (userIndex !== -1) {
            // User exists! We must verify if the password matches their history
            const user = userDatabase[userIndex];
            
            // Loop through stored password hash history
            let matchesHistory = false;
            for (const record of user.passwordHistory) {
                // Compute hash of entered password with this record's salt
                const computedHash = await digestPassword(password, record.salt);
                if (computedHash === record.hash) {
                    matchesHistory = true;
                    break;
                }
            }

            if (matchesHistory) {
                showDbMessage("Access Blocked: You cannot reuse your old password! Hashed match discovered in user history logs.", "error");
                // Highlight input with a shake effect
                dbPasswordInput.classList.add("shake");
                setTimeout(() => dbPasswordInput.classList.remove("shake"), 500);
                return;
            }

            // Password is new. Let's register it to their history log!
            const newSalt = generateHexSalt();
            const newHash = await digestPassword(password, newSalt);
            
            user.salt = newSalt;
            user.hash = newHash;
            user.passwordHistory.push({ salt: newSalt, hash: newHash });
            
            showDbMessage(`Profile updated successfully! New password hash registered. Old hash logged in credentials history array.`, "success");
        } else {
            // Registering brand new user
            const newSalt = generateHexSalt();
            const newHash = await digestPassword(password, newSalt);
            
            const newUser = {
                username: username,
                salt: newSalt,
                hash: newHash,
                passwordHistory: [
                    { salt: newSalt, hash: newHash }
                ]
            };

            userDatabase.push(newUser);
            showDbMessage(`User "${username}" registered successfully! Plaintext password discarded. Salted hash saved.`, "success");
        }

        // Save State
        saveUserDatabase();
        dbPasswordInput.value = "";
    });

    function showDbMessage(message, type) {
        dbMessageText.textContent = message;
        dbMessageBox.className = `alert-box ${type === "success" ? "success" : ""}`;
    }

    function renderDatabaseTable() {
        dbTableBody.innerHTML = "";

        if (userDatabase.length === 0) {
            dbTableBody.innerHTML = `
                <tr class="empty-row">
                    <td colspan="3" class="text-center text-muted">No database entries. Register a user to populate.</td>
                </tr>
            `;
            return;
        }

        userDatabase.forEach(user => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td><strong>${escapeHtml(user.username)}</strong></td>
                <td>${user.salt}</td>
                <td title="${user.hash}">${user.hash}</td>
            `;
            dbTableBody.appendChild(row);
        });
    }

    function escapeHtml(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Clear db handler
    btnClearDb.addEventListener("click", () => {
        if (confirm("Are you sure you want to purge all records from the simulated database?")) {
            userDatabase = [];
            saveUserDatabase();
            showDbMessage("Simulated database has been cleared.", "success");
        }
    });

    // -------------------------------------------------------------
    // Security Academy Interactive Sandbox
    // -------------------------------------------------------------
    acadLenSlider.addEventListener("input", () => {
        acadLenVal.textContent = `${acadLenSlider.value} chars`;
        updateAcademyCalculation();
    });

    academyChips.forEach(chip => {
        chip.addEventListener("click", () => {
            chip.classList.toggle("active");
            updateAcademyCalculation();
        });
    });

    function updateAcademyCalculation() {
        const length = parseInt(acadLenSlider.value);
        let pool = 0;

        if (document.getElementById("chip-lower").classList.contains("active")) pool += 26;
        if (document.getElementById("chip-upper").classList.contains("active")) pool += 26;
        if (document.getElementById("chip-digit").classList.contains("active")) pool += 10;
        if (document.getElementById("chip-sym").classList.contains("active")) pool += 32;

        const entropy = pool > 0 ? length * (Math.log(pool) / Math.log(2)) : 0;
        const roundedEntropy = Math.round(entropy);

        acadEntropyResult.textContent = `${roundedEntropy} bits`;

        let difficulty = "Weak (Crackable in Seconds)";
        let color = "var(--strength-vweak)";

        if (roundedEntropy >= 80) {
            difficulty = "Bulletproof (Centuries to Crack)";
            color = "var(--strength-bulletproof)";
        } else if (roundedEntropy >= 60) {
            difficulty = "Strong (Years to Crack)";
            color = "var(--strength-strong)";
        } else if (roundedEntropy >= 40) {
            difficulty = "Fair (Days/Weeks to Crack)";
            color = "var(--strength-fair)";
        } else if (roundedEntropy >= 28) {
            difficulty = "Weak (Hours to Crack)";
            color = "var(--strength-weak)";
        }

        acadDifficulty.textContent = difficulty;
        acadDifficulty.style.color = color;
    }

    // -------------------------------------------------------------
    // Initializer Runs
    // -------------------------------------------------------------
    loadUserDatabase();
    updateAcademyCalculation();
});
