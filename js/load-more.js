
function showNextBatch(batchId) {
    
    const batch = document.getElementById(batchId);
    if (batch) {
        batch.classList.remove('d-none');
    }
    
    event.target.closest('.load-more-container').classList.add('d-none');

    if (batchId === 'batch2') {
        const nextContainer = document.getElementById('loadMoreContainer2');
        if (nextContainer) nextContainer.classList.remove('d-none');
    }
}
