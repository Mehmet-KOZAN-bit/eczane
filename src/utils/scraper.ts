export const findDrugNameOnWeb = async (barcode: string) => {
    try {
        const query = `${barcode} ilaç fiyatı nedir`;
        const response = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
            headers: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1' }
        });
        const htmlText = await response.text();
        const titleMatch = htmlText.match(/<a[^>]*class="[^"]*result__a[^"]*"[^>]*>([\s\S]*?)<\/a>/);
        if (titleMatch && titleMatch[1]) {
            let foundName = titleMatch[1].replace(/<\/?[^>]+(>|$)/g, "").replace(/Fiyatı.*/i, '').replace(/Nedir.*/i, '').replace(/Kullanımı.*/i, '').replace(/Yan Etkileri.*/i, '').replace(/Prospektüsü.*/i, '').replace(/20\d\d/g, '').replace(/\s-\s.*/, '').trim();
            if (foundName.length < 3 || !isNaN(Number(foundName))) return null;
            return foundName;
        }
        return null;
    } catch (error) { return null; }
};
