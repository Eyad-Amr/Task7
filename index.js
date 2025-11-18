let Inheritance = prompt("كم مال الورث");
let Q1 = confirm("هل يوجد زوجة؟");

if(Q1 == true)
{
    let Wifeshare = Inheritance*(1/8);
    let Inheritanceleft= Inheritance - Wifeshare;
    let Boycount = prompt("ما هو عدد الاولاد؟");
    let Girlcount = prompt("ما هو عدد البنات؟");
    let Childcount = Boycount + Girlcount;
    if(Childcount != 0)
    {
        let Boyshare = Inheritanceleft*(2/3);
        let Moneyperboy = Boyshare/Boycount;
        let Girlshare = Inheritanceleft*(1/3);
        let Moneypergirl = Girlshare/Girlcount;
        document.writeln("تحصل الزوجة على "  + Wifeshare + " جنيه");
        document.writeln("يحصل كل ولد على " + Moneyperboy + " جنيه");
        document.writeln("تحصل كل بنت على " + Moneypergirl + " جنيه");
    }
    else
    {
        document.writeln("تحصل الزوجة على "  + Inheritance + " جنيه");
    }
}
else
{
    
    
        let Boycount = prompt("ما هو عدد الاولاد؟");
        let Girlcount = prompt("ما هو عدد البنات؟");
        let Childcount = Boycount + Girlcount;
        if(Childcount != 0)
        {
        let Boyshare = Inheritance*(2/3);
        let Moneyperboy = Boyshare/Boycount;
        let Girlshare = Inheritance*(1/3);
        let Moneypergirl = Girlshare/Girlcount;
        document.writeln("يحصل كل ولد على " + Moneyperboy + " جنيه");
        document.writeln("تحصل كل بنت على " + Moneypergirl + " جنيه");
    }
    else
    {
        document.writeln("لا يوجد اولاد او زوجة بورثوا.");
    }
}