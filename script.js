// Theme management
function initTheme() {
    const hour = new Date().getHours();
    const isNight = hour >= 18 || hour < 6;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        document.body.className = savedTheme;
    } else {
        document.body.className = isNight ? 'dark' : 'light';
    }
    
    updateThemeIcon();
}

function toggleTheme() {
    const currentTheme = document.body.className;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.getElementById('themeIcon');
    icon.textContent = document.body.className === 'light' ? '🌙' : '☀️';
}

// Initialize theme
initTheme();
document.getElementById('themeBtn').addEventListener('click', toggleTheme);

// Render Old and New Testament sections
function renderBible() {
    const categoriesContainer = document.getElementById('categories');
    
    // Old Testament
    const oldTestament = createTestamentSection('Old Testament', 39, [
        { id: 'law', name: 'Law (Pentateuch)', books: bibleData.law },
        { id: 'history', name: 'History', books: bibleData.history },
        { id: 'poetry', name: 'Poetry', books: bibleData.poetry },
        { id: 'major-prophets', name: 'Major Prophets', books: bibleData.majorProphets },
        { id: 'minor-prophets', name: 'Minor Prophets', books: bibleData.minorProphets }
    ]);
    categoriesContainer.appendChild(oldTestament);
    
    // New Testament
    const newTestament = createTestamentSection('New Testament', 27, [
        { id: 'gospels', name: 'Gospels', books: bibleData.gospels },
        { id: 'acts', name: 'Acts', books: bibleData.acts },
        { id: 'epistles-paul', name: 'Epistles of Paul', books: bibleData.epistlesPaul },
        { id: 'other-epistles', name: 'Other Epistles', books: bibleData.otherEpistles },
        { id: 'revelation', name: 'Revelation', books: bibleData.revelation }
    ]);
    categoriesContainer.appendChild(newTestament);
}

function createTestamentSection(title, bookCount, categories) {
    const section = document.createElement('div');
    section.className = 'testament-section';
    
    const header = document.createElement('div');
    header.className = 'testament-header';
    header.innerHTML = `<h2>${title} <span class="book-count">(${bookCount} books)</span></h2>`;
    section.appendChild(header);
    
    categories.forEach(category => {
        const categoryDiv = createCategory(category);
        section.appendChild(categoryDiv);
    });
    
    return section;
}

function createCategory(category) {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = 'category';
    categoryDiv.id = `category-${category.id}`;
    
    // Category header (clickable for summary)
    const header = document.createElement('div');
    header.className = `category-header ${category.id}`;
    const headerText = document.createElement('span');
    headerText.textContent = category.name;
    header.appendChild(headerText);
    header.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCategorySummary(categoryDiv, category.id);
    });
    
    // Category summary (hidden by default)
    const summaryDiv = document.createElement('div');
    summaryDiv.className = 'category-summary';
    summaryDiv.innerHTML = `<p>${categorySummaries[category.id]}</p>`;
    
    // Books list
    const booksList = document.createElement('ul');
    booksList.className = 'books-list';
    
    category.books.forEach(book => {
        const bookItem = createBookListItem(book);
        booksList.appendChild(bookItem);
    });
    
    categoryDiv.appendChild(header);
    categoryDiv.appendChild(summaryDiv);
    categoryDiv.appendChild(booksList);
    
    return categoryDiv;
}

function createBookListItem(book) {
    const li = document.createElement('li');
    li.className = 'book-item';
    
    const bookName = document.createElement('div');
    bookName.className = 'book-name';
    bookName.textContent = book.name;
    bookName.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBookDetails(li, book);
    });
    
    const bookDetails = document.createElement('div');
    bookDetails.className = 'book-details';
    
    // Why read this
    if (book.whyRead) {
        const whySection = document.createElement('div');
        whySection.className = 'summary-section';
        whySection.innerHTML = `<h3>Why Read This Book?</h3><p>${book.whyRead}</p>`;
        bookDetails.appendChild(whySection);
    }
    
    // Subjects covered
    if (book.subjects && book.subjects.length > 0) {
        const subjectsSection = document.createElement('div');
        subjectsSection.className = 'summary-section';
        subjectsSection.innerHTML = '<h3>Subjects Covered</h3>';
        const subjectsList = document.createElement('ul');
        subjectsList.className = 'subjects-list';
        
        book.subjects.forEach(subject => {
            const subjectLi = document.createElement('li');
            subjectLi.innerHTML = `<span class="subject-name">${subject.name}:</span> <span class="verse-ref">${subject.verses}</span>`;
            subjectsList.appendChild(subjectLi);
        });
        
        subjectsSection.appendChild(subjectsList);
        bookDetails.appendChild(subjectsSection);
    }
    
    // Historical narrative
    if (book.historicalNarrative) {
        const histSection = document.createElement('div');
        histSection.className = 'summary-section';
        histSection.innerHTML = `<h3>Historical Narrative</h3><p>${book.historicalNarrative}</p>`;
        if (book.historicalVerses) {
            histSection.innerHTML += `<p class="verse-ref">Key verses: ${book.historicalVerses}</p>`;
        }
        bookDetails.appendChild(histSection);
    }
    
    // Archaeological evidence
    if (book.archaeologicalEvidence) {
        const archSection = document.createElement('div');
        archSection.className = 'summary-section';
        archSection.innerHTML = `<h3>Archaeological Evidence</h3><p>${book.archaeologicalEvidence}</p>`;
        bookDetails.appendChild(archSection);
    }
    
    // Main theme
    if (book.mainTheme) {
        const themeSection = document.createElement('div');
        themeSection.className = 'summary-section';
        themeSection.innerHTML = `<h3>Main Theme</h3><p>${book.mainTheme}</p>`;
        if (book.themeVerses) {
            themeSection.innerHTML += `<p class="verse-ref">Key verses: ${book.themeVerses}</p>`;
        }
        bookDetails.appendChild(themeSection);
    }
    
    li.appendChild(bookName);
    li.appendChild(bookDetails);
    
    return li;
}

function toggleCategorySummary(categoryDiv, categoryId) {
    const summaryDiv = categoryDiv.querySelector('.category-summary');
    const header = categoryDiv.querySelector('.category-header');
    
    summaryDiv.classList.toggle('expanded');
    header.classList.toggle('summary-expanded');
}

function toggleBookDetails(bookItem, book) {
    const detailsDiv = bookItem.querySelector('.book-details');
    const bookName = bookItem.querySelector('.book-name');
    
    detailsDiv.classList.toggle('expanded');
    bookName.classList.toggle('expanded');
}

// Notes Panel Management
function initNotes() {
    const notesPanel = document.getElementById('notesPanel');
    const notesBtn = document.getElementById('notesBtn');
    const closeNotesBtn = document.getElementById('closeNotesBtn');
    const notesTextarea = document.getElementById('notesTextarea');
    
    // Load saved notes from localStorage
    const savedNotes = localStorage.getItem('bibleNotes');
    if (savedNotes) {
        notesTextarea.value = savedNotes;
    }
    
    // Save notes automatically as user types (with debounce)
    let saveTimeout;
    notesTextarea.addEventListener('input', () => {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            localStorage.setItem('bibleNotes', notesTextarea.value);
        }, 500); // Save 500ms after user stops typing
    });
    
    // Toggle notes panel
    notesBtn.addEventListener('click', () => {
        notesPanel.classList.toggle('open');
    });
    
    // Close notes panel
    closeNotesBtn.addEventListener('click', () => {
        notesPanel.classList.remove('open');
    });
    
    // Close panel when clicking outside (optional)
    document.addEventListener('click', (e) => {
        if (notesPanel.classList.contains('open') && 
            !notesPanel.contains(e.target) && 
            !notesBtn.contains(e.target)) {
            // Optional: uncomment to close when clicking outside
            // notesPanel.classList.remove('open');
        }
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    renderBible();
    initNotes();
});
