    const phones = [
        { model: "PhoneA", brand: "Iphone", price: 95000 },
        { model: "PhoneB", brand: "Samsung", price: 40000 },
        { model: "PhoneC", brand: "Oppo", price: 26000 },
        { model: "PhoneD", brand: "Nokia", price: 35000 },
        { model: "PhoneE", brand: "Iphone", price: 105000 },
        { model: "PhoneF", brand: "HTC", price: 48000 },
    ];

    // console.log(phones.keys())
    console.log(Object.keys(phones[0]))
    console.log(Object.values(phones[0]))


    console.log(phones[0].price)
    function allPhonesPrice (phones) {
        console.log(phones)
        let total = 0;
        for (let phone of phones) {
            total += phone.price;
        }
        return total / phones.length
    }

    const totalPrice = allPhonesPrice(phones);
    console.log('Total Price of all phones in average:', Math.ceil(totalPrice));