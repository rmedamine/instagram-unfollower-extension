(async function unfollowInBatches() {
    const nextBatchSelector = 'a[href$="/following/"]';
    const closePopupSelector = 'button._abl-';

    async function unfollowCurrentList() {
        const container = document.querySelector('div[style*="overflow: hidden auto"]');
        if (!container) return 0;

        const followingButtons = Array.from(container.querySelectorAll('button'))
            .filter(btn => btn.innerText.includes("Suivi(e)"));

        console.log(`Found ${followingButtons.length} accounts to unfollow in current batch.`);

        for (let i = 0; i < followingButtons.length; i++) {
            const btn = followingButtons[i];
            btn.click();
            console.log(`Clicked "Following" button ${i + 1}`);

            await new Promise(r => setTimeout(r, 800));
            const firstConfirm = Array.from(document.querySelectorAll('button'))
                .find(b => b.innerText.includes("Ne plus suivre"));
            if (firstConfirm) firstConfirm.click();
            console.log(`Clicked first confirmation for button ${i + 1}`);

            await new Promise(r => setTimeout(r, 500));
            const secondConfirm = Array.from(document.querySelectorAll('span'))
                .find(s => s.innerText.includes("Ne plus suivre"));
            if (secondConfirm) secondConfirm.click();
            console.log(`Clicked second confirmation for button ${i + 1}`);

            await new Promise(r => setTimeout(r, 1000));
        }

        const closeBtn = document.querySelector(closePopupSelector);
        if (closeBtn) {
            closeBtn.click();
            console.log("Closed batch popup.");
            await new Promise(r => setTimeout(r, 1500));
        }

        return followingButtons.length;
    }

    let batch = 0;
    while (true) {
        batch++;
        const unfollowed = await unfollowCurrentList();
        if (unfollowed === 0) {
            console.log("No more accounts in this batch.");
        }

        const nextBtn = document.querySelector(nextBatchSelector);
        if (!nextBtn) {
            console.log("✅ No more batches, finished all unfollows.");
            break;
        }

        nextBtn.click();
        console.log(`Clicked next batch button (batch ${batch})`);
        await new Promise(r => setTimeout(r, 2000));
    }
})();
