    // laptop = 35000 tk
    // tablet = 15000 tk
    // mobile = 20000 tk


    const laptopPrice = 35000;
    const tabletPrice = 15000;
    const mobilePrice = 20000;

    function totalMoney(laptopQuantity, tabletQuantity, mobileQuantity) {
        const totalPrice = laptopQuantity + tabletQuantity + mobileQuantity;
        return totalPrice;
    }

    const total = totalMoney(laptopPrice, tabletPrice, mobilePrice);
    console.log('the total money of elecstonice divice :', total);