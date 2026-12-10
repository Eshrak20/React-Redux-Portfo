const fullName = "Tashrif Hasan Jilan Eshrak";
const isPortfolioAuthor = (name) =>
    ["admin", "eshrak", "eshrak g", "eshrakg", fullName.toLowerCase()].includes(name.trim().toLowerCase());

export const BlogPrintHeader = ({ title, language, authorName, publishedAt }) => {
    const bn = language === "bn";
    const date = publishedAt && new Date(publishedAt);
    return (
        <header className="print-only blog-print-header" lang={language}>
            <div className="blog-print-kicker">Eshrak’s Digital Notebook</div>
            <h1>{title}</h1>
            <p>
                {isPortfolioAuthor(authorName) ? fullName : authorName}
                {date && Number.isFinite(date.getTime()) && (
                    <> · <time dateTime={date.toISOString()}>{date.toLocaleDateString(bn ? "bn-BD" : "en-GB", { dateStyle: "long" })}</time></>
                )}
            </p>
        </header>
    );
};

export const BlogPrintAuthor = ({ authorName, designation, language, portfolioUrl }) => {
    const owner = isPortfolioAuthor(authorName);
    const bn = language === "bn";
    return (
        <section className={`print-only blog-print-author ${owner ? "blog-print-cv" : ""}`} lang={language}>
            <div className="blog-print-kicker">{bn ? "লেখক পরিচিতি" : "About the author"}</div>
            <h2>{owner ? fullName : authorName}</h2>
            {owner ? (
                <>
                    <p>{bn
                        ? "ইনোভেশন ল্যাব ৩৬০-এ ফুল স্ট্যাক ডেভেলপার। Laravel ও MySQL দিয়ে REST API তৈরি করেন, Filament দিয়ে অ্যাডমিন প্যানেল তৈরি করেন এবং React অ্যাপের সঙ্গে সেগুলো যুক্ত করেন।"
                        : "Full-stack developer at Innovation Lab 360. Eshrak builds REST APIs with Laravel and MySQL, creates admin panels with Filament, and connects those systems to React applications."}</p>
                    <h3>{bn ? "পেশাগত অভিজ্ঞতা" : "Professional experience"}</h3>
                    <p><strong>Innovation Lab 360</strong> · {bn ? "নভেম্বর ২০২৪ থেকে" : "Since November 2024"}</p>
                    <p>{bn
                        ? "যুক্তরাষ্ট্রের কেয়ারগিভিং ও কন্ট্রাক্টর সেবার অ্যাপের জন্য REST API তৈরি করেছেন। Flutter অ্যাপের সঙ্গে Laravel যুক্ত করেছেন এবং ইনভেন্টরি ও অর্ডার ব্যবস্থাপনার মডিউল তৈরি করেছেন।"
                        : "Built REST APIs for US caregiving and contractor service apps, integrated Laravel with Flutter clients, and developed inventory and order management modules."}</p>
                    <h3>{bn ? "নির্বাচিত প্রকল্প" : "Selected project"}</h3>
                    <p><strong>Shopno Neer</strong> — {bn ? "React, Laravel ও MySQL দিয়ে তৈরি রিয়েল এস্টেট প্ল্যাটফর্ম।" : "A real estate platform built with React, Laravel, and MySQL."}</p>
                    <h3>{bn ? "প্রযুক্তিগত দক্ষতা" : "Technical skills"}</h3>
                    <p>PHP · Laravel · Filament · React · Redux Toolkit · TypeScript · MySQL · PostgreSQL</p>
                    <h3>{bn ? "পোর্টফোলিও" : "Portfolio"}</h3>
                    <a href={portfolioUrl}>e.veringroup.com/about</a>
                </>
            ) : designation && <p>{designation}</p>}
        </section>
    );
};
