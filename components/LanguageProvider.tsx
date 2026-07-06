"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "hi";
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; toggleLanguage: () => void };
const LanguageContext = createContext<LanguageContextValue | null>(null);

const hi: Record<string, string> = {
  "Loan & Finance Assistance in Vadodara": "वडोदरा में लोन और फाइनेंस सहायता",
  "Your Trusted Partner for": "आपका भरोसेमंद साथी",
  "All Types of Loans": "हर प्रकार के लोन के लिए",
  "Fast, Simple & Transparent Loan Solutions in Vadodara": "वडोदरा में तेज़, सरल और पारदर्शी लोन समाधान",
  "Get professional loan assistance for personal, business, home, mortgage and vehicle finance requirements.": "पर्सनल, बिज़नेस, होम, मॉर्गेज और वाहन फाइनेंस की ज़रूरतों के लिए प्रोफेशनल लोन सहायता पाएं।",
  "Apply for Loan": "लोन के लिए आवेदन करें", "WhatsApp Now": "अभी व्हाट्सऐप करें", "Call Now": "अभी कॉल करें",
  "Focused Service": "केंद्रित सेवा", "Loan Options": "लोन विकल्प", "Guidance": "मार्गदर्शन",
  "Instant Loan Apply": "तुरंत लोन आवेदन", "Fill your details & we'll contact you": "अपनी जानकारी भरें, हम आपसे संपर्क करेंगे",
  "Full Name": "पूरा नाम", "Mobile Number": "मोबाइल नंबर", "Loan Type": "लोन का प्रकार", "Required Loan Amount": "आवश्यक लोन राशि",
  "Enter your full name": "अपना पूरा नाम दर्ज करें", "10-digit mobile number": "10 अंकों का मोबाइल नंबर", "Select loan type": "लोन का प्रकार चुनें", "Enter loan amount": "लोन राशि दर्ज करें", "Apply Now": "अभी आवेदन करें",
  "Your information is kept private and used for your enquiry.": "आपकी जानकारी निजी रखी जाती है और केवल आपकी पूछताछ के लिए उपयोग होती है।",
  "Quick Assistance": "त्वरित सहायता", "Responsive guidance for your loan enquiry.": "आपकी लोन पूछताछ के लिए समय पर मार्गदर्शन।",
  "Simple Process": "सरल प्रक्रिया", "A clear and easy enquiry journey.": "स्पष्ट और आसान पूछताछ प्रक्रिया।",
  "Transparent Guidance": "पारदर्शी मार्गदर्शन", "Straightforward communication at each step.": "हर चरण पर स्पष्ट संवाद।",
  "Vadodara Focused": "वडोदरा केंद्रित", "Local loan assistance for Vadodara customers.": "वडोदरा के ग्राहकों के लिए स्थानीय लोन सहायता।",
  "Trusted Loan Assistance": "भरोसेमंद लोन सहायता", "Guidance built around your loan requirement.": "आपकी लोन ज़रूरत के अनुसार मार्गदर्शन।",
  "We help customers explore loan options based on their requirements and applicable lender eligibility criteria.": "हम ग्राहकों को उनकी ज़रूरत और लागू ऋणदाता पात्रता मानदंड के आधार पर लोन विकल्प समझने में मदद करते हैं।",
  "Why Choose Us": "हमें क्यों चुनें", "Why Choose": "क्यों चुनें", "Varad Loans?": "वरद लोन्स?",
  "Professional, customer-oriented loan assistance with a simple and transparent approach.": "सरल और पारदर्शी तरीके से ग्राहक-केंद्रित प्रोफेशनल लोन सहायता।",
  "Multiple Loan Options": "कई लोन विकल्प", "Customer-Focused Guidance": "ग्राहक-केंद्रित मार्गदर्शन", "Transparent Assistance": "पारदर्शी सहायता", "Personal Assistance": "व्यक्तिगत सहायता", "Simple Enquiry Process": "सरल पूछताछ प्रक्रिया",
  "Our Loan Services": "हमारी लोन सेवाएं", "Financial solutions for your": "आपकी ज़रूरतों के लिए", "important requirements.": "वित्तीय समाधान।",
  "Explore loan assistance for personal, business, home, vehicle and property-related requirements.": "पर्सनल, बिज़नेस, होम, वाहन और प्रॉपर्टी से जुड़ी ज़रूरतों के लिए लोन सहायता देखें।",
  "Personal Loan": "पर्सनल लोन", "Business Loan": "बिज़नेस लोन", "Home Loan": "होम लोन", "Mortgage Loan": "मॉर्गेज लोन", "Car Loan": "कार लोन", "Two Wheeler Loan": "टू व्हीलर लोन", "Balance Transfer Loan": "बैलेंस ट्रांसफर लोन", "Loan Against Property": "प्रॉपर्टी पर लोन",
  "Instant Loan Assistance": "तुरंत लोन सहायता", "Need Help Choosing the": "चुनने में मदद चाहिए", "Right Loan?": "सही लोन?",
  "Connect with Varad Loans & Finance Advisor for professional loan assistance in Vadodara.": "वडोदरा में प्रोफेशनल लोन सहायता के लिए Varad Loans & Finance Advisor से संपर्क करें।",
  "Get Your Loan in 4 Easy Steps": "4 आसान चरणों में लोन प्रक्रिया", "Apply Online": "ऑनलाइन आवेदन करें", "Initial Guidance": "प्रारंभिक मार्गदर्शन", "Loan Process Assistance": "लोन प्रक्रिया सहायता", "Lender Decision": "ऋणदाता का निर्णय",
  "Smart Finance Tools": "स्मार्ट फाइनेंस टूल्स", "Calculate EMI &": "EMI की गणना करें और", "Check Eligibility": "पात्रता जांचें",
  "EMI Calculator": "EMI कैलकुलेटर", "Plan Your Monthly EMI": "अपनी मासिक EMI की योजना बनाएं", "Loan Amount": "लोन राशि", "Interest Rate (% per annum)": "ब्याज दर (% वार्षिक)", "Loan Tenure (Months)": "लोन अवधि (महीने)", "Estimated Monthly EMI": "अनुमानित मासिक EMI", "Principal Amount": "मूलधन राशि", "Total Interest": "कुल ब्याज", "Total Amount Payable": "कुल देय राशि",
  "Eligibility Checker": "पात्रता जांच", "Check Indicative Eligibility": "अनुमानित पात्रता जांचें", "Monthly Income": "मासिक आय", "Existing EMI": "मौजूदा EMI", "Employment Type": "रोज़गार का प्रकार", "Indicative Eligibility Estimate": "अनुमानित पात्रता",
  "Check Your CIBIL Score — FREE": "अपना CIBIL स्कोर जांचें — मुफ्त", "Check CIBIL Score": "CIBIL स्कोर जांचें", "What Our Customers Say": "हमारे ग्राहक क्या कहते हैं",
  "Frequently Asked Questions": "अक्सर पूछे जाने वाले प्रश्न", "Questions?": "सवाल हैं?", "We Have Answers": "हमारे पास जवाब हैं", "Simple answers to common questions about our loan assistance process.": "हमारी लोन सहायता प्रक्रिया से जुड़े सामान्य सवालों के सरल जवाब।",
  "Contact Us": "संपर्क करें", "Have a Loan Requirement?": "लोन की ज़रूरत है?", "Get in Touch": "हमसे संपर्क करें", "Connect with Varad Loans & Finance Advisor for professional loan assistance.": "प्रोफेशनल लोन सहायता के लिए Varad Loans & Finance Advisor से संपर्क करें।",
  "Contact Information": "संपर्क जानकारी", "Call / WhatsApp": "कॉल / व्हाट्सऐप", "Email": "ईमेल", "Office Address": "ऑफिस पता", "Send Us a Message": "हमें संदेश भेजें", "Message": "संदेश", "Send Message": "संदेश भेजें",
  "Enter mobile number": "मोबाइल नंबर दर्ज करें", "Enter email address": "ईमेल पता दर्ज करें", "Tell us about your loan requirement": "अपनी लोन ज़रूरत के बारे में बताएं",
  "Enquiry Submitted Successfully": "पूछताछ सफलतापूर्वक जमा हुई", "Send another enquiry": "एक और पूछताछ भेजें",
  "Quick Links": "त्वरित लिंक", "Contact": "संपर्क", "Home": "होम", "About Us": "हमारे बारे में", "Services": "सेवाएं", "CIBIL Score": "CIBIL स्कोर",
  "Professional loan assistance and finance guidance in Vadodara.": "वडोदरा में प्रोफेशनल लोन सहायता और फाइनेंस मार्गदर्शन।", "Office Address: Vadodara": "ऑफिस पता: वडोदरा"
};

function translatePage(language: Language) {
  const root = document.querySelector("main");
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const current = node.nodeValue ?? "";
    const trimmed = current.trim();
    if (!trimmed) return;
    const el = node.parentElement;
    if (el?.closest("script,style")) return;
    if (!el?.dataset.enText) el!.dataset.enText = trimmed;
    const english = el?.dataset.enText ?? trimmed;
    const translated = language === "hi" ? hi[english] : english;
    if (translated) node.nodeValue = current.replace(trimmed, translated);
  });
  root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[placeholder], textarea[placeholder]").forEach((el) => {
    if (!el.dataset.enPlaceholder) el.dataset.enPlaceholder = el.placeholder;
    const english = el.dataset.enPlaceholder;
    el.placeholder = language === "hi" ? hi[english] ?? english : english;
  });
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const setLanguage = (value: Language) => setLanguageState(value);
  useEffect(() => {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
    translatePage(language);
    const observer = new MutationObserver(() => translatePage(language));
    const main = document.querySelector("main");
    if (main) observer.observe(main, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [language]);
  return <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage: () => setLanguage(language === "en" ? "hi" : "en") }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
