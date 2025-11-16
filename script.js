function setClock() {
    const now = new Date(); // বর্তমান সময় নিলাম

    const seconds = now.getSeconds(); // সেকেন্ড বের করলাম
    const minutes = now.getMinutes(); // মিনিট বের করলাম
    const hours = now.getHours(); // ঘণ্টা বের করলাম

    // সেকেন্ডের কাঁটার ডিগ্রি হিসাব (৬০ সেকেন্ড = ৩৬০ ডিগ্রি)
    const secondDeg = ((seconds / 60) * 360) + 90;

    // মিনিটের কাঁটার ডিগ্রি হিসাব
    const minuteDeg = ((minutes / 60) * 360) + 90;

    // ঘণ্টার কাঁটার ডিগ্রি হিসাব (১২ ঘণ্টা = ৩৬০ ডিগ্রি)
    const hourDeg = ((hours / 12) * 360) + 90;

    // প্রতিটি কাঁটাকে ঘোরানোর জন্য style পরিবর্তন
    document.getElementById("second-hand").style.transform = `rotate(${secondDeg}deg)`;
    document.getElementById("minute-hand").style.transform = `rotate(${minuteDeg}deg)`;
    document.getElementById("hour-hand").style.transform = `rotate(${hourDeg}deg)`;
}

// প্রতি ১ সেকেন্ড পর পর ঘড়ি আপডেট হবে
setInterval(setClock, 1000);

setClock(); // প্রথমবার লোড হলে একবার আপডেট
