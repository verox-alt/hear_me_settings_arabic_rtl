import React, { useContext, useEffect, useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  TextInput,
  Text as NativeText,
  View as NativeView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import * as Speech from "expo-speech";
import { useFonts } from "expo-font";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Cairo_400Regular,
  Cairo_600SemiBold,
  Cairo_700Bold,
} from "@expo-google-fonts/cairo";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const hearMeMark = require("./assets/hear-me-mark.png");
const hearMeProfileIcon = require("./assets/hear-me-profile-icon.png");
const AVATAR_PRESETS = {
  "نور": { icon: "face", color: "#6357b8" },
  "رامي": { icon: "record-voice-over", color: "#187a72" },
  "ليا": { icon: "accessibility-new", color: "#c56b47" },
};

const LanguageContext = React.createContext("العربية");
const translations = {
  English: {
    "التواصل بلا حدود": "Communication without limits",
    "الإعدادات": "Settings",
    "خصّص تجربتك لتناسب احتياجاتك اليومية": "Customize your experience to fit your everyday needs",
    "مستخدم نشط": "Active user",
    "مستوى التعلّم: متقدم (المستوى ٤)": "Learning level: Advanced (Level 4)",
    "مستوى التعلّم: مبتدئ": "Learning level: Beginner",
    "لغة الإشارة المغربية": "Moroccan Sign Language",
    "مسارات تعليمية": "Learning paths",
    "إشارة مترجمة": "Signs translated",
    "١,٤٢٠": "1,420",
    "٢٨ يوماً": "28 days",
    "التزام متواصل": "Learning streak",
    "الحساب والمعلومات": "Account and information",
    "تعديل الملف الشخصي": "Edit profile",
    "مستخدم Hear Me": "Hear Me user",
    "الاسم والصورة والبريد الإلكتروني": "Name, photo, and email",
    "شهادات الإنجاز وحالة العضوية": "Achievements and membership",
    "عرض شارات التميز الأكاديمي": "View your achievement badges",
    "شهادات الإنجاز": "Achievements",
    "لديك 12 درساً مكتملًا وشهادة تقدّم أسبوعية نشطة.": "You have completed 12 lessons and have an active weekly progress certificate.",
    "اللغات والتفضيلات": "Languages and preferences",
    "لغة واجهة التطبيق": "App interface language",
    "الإعداد الحالي:": "Current setting:",
    "الدارجة المغربية": "Moroccan Darija",
    "لغة الإشارة المغربية (LSM)": "Moroccan Sign Language (LSM)",
    "لغة الإشارة السعودية (SSL)": "Saudi Sign Language (SSL)",
    "لغة الإشارة الأمريكية (ASL)": "American Sign Language (ASL)",
    "العربية (الفصحى)": "Arabic (Modern Standard)",
    "العربية (اللهجة السعودية)": "Arabic (Saudi dialect)",
    "English": "English",
    "Français": "French",
    "العربية": "Arabic",
    "٣": "3",
    "تغيير لغة العرض العامة": "Change the app display language",
    "هذه الصفحة قيد الإعداد وستتوفر قريباً.": "This page is under development and will be available soon.",
    "لغة الإشارة الافتراضية": "Default sign language",
    "القاموس المستخدم في شاشة الترجمة": "Dictionary used on the translation screen",
    "لغة النطق والنص الافتراضية": "Default speech and text language",
    "مخرجات الصوت وتحويل الإشارات لنص": "Speech output and sign-to-text language",
    "المجسم الافتراضي": "Sign avatar",
    "مظهر وتخصيص المجسم": "Avatar appearance and customization",
    "اختيار الشخصية، الملابس، والإضاءة": "Choose the character, clothing, and lighting",
    "نور (المجسم الافتراضي)": "Noor (default avatar)",
    "اليد المسيطرة: اليد ": "Dominant hand: ",
    "اليسرى": "Left",
    "اليمنى": "Right",
    "تعديل": "Edit",
    "اليد المسيطرة بالإشارة": "Dominant signing hand",
    "عكس اتجاه الحركة ليناسب مستخدم اليد اليسرى": "Mirror movement for left-handed users",
    "الخصوصية وأمان البيانات": "Privacy and data security",
    "المعالجة المحلية على الجهاز": "On-device processing",
    "تحليل إطارات الكاميرا على الهاتف دون إرسال الفيديو للخوادم.": "Analyze camera frames on your phone without sending video to servers.",
    "تخزين المحادثات محلياً": "Store conversations on this device",
    "حفظ سجل الترجمات على ذاكرة الهاتف مع تشفير كامل.": "Save translation history on your phone with encryption.",
    "إدارة أذونات الكاميرا والميكروفون": "Manage camera and microphone permissions",
    "التحكم في صلاحيات النظام في أي وقت": "Manage system permissions at any time",
    "أذونات الجهاز": "Device permissions",
    "اختر الإعدادات لفتح صلاحيات التطبيق.": "Open settings to manage app permissions.",
    "إلغاء": "Cancel",
    "إغلاق اختيار اللغة": "Close language selection",
    "إغلاق الاختيار": "Close selection",
    "إغلاق تعديل الملف": "Close profile editor",
    "تبديل الكاميرا": "Switch camera",
    "فتح الإعدادات": "Open settings",
    "تعذّر فتح الإعدادات": "Could not open settings",
    "المظهر وسهولة الوصول": "Appearance and accessibility",
    "مظهر الواجهة": "App appearance",
    "فاتح / داكن لتوفير الطاقة والراحة البصرية": "Light or dark mode for comfort and visibility",
    "فاتح": "Light",
    "داكن": "Dark",
    "ردود الفعل اللمسية والاهتزاز": "Haptic feedback and vibration",
    "اهتزاز لطيف عند التعرف على إشارة يد جديدة.": "A gentle vibration when a new hand sign is recognized.",
    "تباين فائق للنصوص الإرشادية": "High contrast for guidance text",
    "زيادة وضوح الخطوط لسهولة القراءة السريعة.": "Improve text clarity for easier reading.",
    "تسجيل الخروج من الحساب": "Sign out",
    "تسجيل الخروج؟": "Sign out?",
    "سيتم إنهاء جلستك الحالية على هذا الجهاز.": "Your current session on this device will end.",
    "تسجيل الخروج": "Sign out",
    "تم تسجيل الخروج": "Signed out",
    "تمت إعادة إعدادات الجهاز إلى الوضع الافتراضي.": "Device settings have been restored to their defaults.",
    "تطبيق Hear Me - الإصدار 1.0.0": "Hear Me app - Version 1.0.0",
    "مشروع تخرج مبتكر بكلية العلوم عين الشق (FSAC)": "An innovative graduation project at Ain Chock Faculty of Sciences (FSAC)",
    "مكرّس لتمكين التواصل الحي ودعم مجتمع الصم وضعاف السمع": "Dedicated to enabling live communication and supporting the Deaf and hard-of-hearing community",
    "تعديل الملف الشخصي": "Edit profile",
    "الاسم": "Name",
    "البريد الإلكتروني": "Email",
    "بيانات غير مكتملة": "Incomplete information",
    "أدخل اسماً وبريدًا إلكترونيًا صحيحًا.": "Enter a name and a valid email address.",
    "حفظ التغييرات": "Save changes",
    "ترجمة": "Translate",
    "تعلّم": "Learn",
    "المجسم": "Avatar",
    "الإشعارات": "Notifications",
    "لا توجد إشعارات جديدة.": "There are no new notifications.",
    "المجسم الافتراضي": "Sign avatar",
    "اختر شخصية الإشارة واتجاهها والإضاءة المناسبة": "Choose your signing character, direction, and lighting",
    "إضاءة ": " lighting",
    " · إضاءة ": " · Lighting ",
    "اختيار الشخصية": "Choose a character",
    "المظهر الكلاسيكي": "Classic appearance",
    "نبرة رسمية": "Formal style",
    "نبرة ودودة": "Friendly style",
    "اليد المسيطرة": "Dominant hand",
    "تحديد اتجاه حركة الإشارة": "Set the direction of sign movement",
    "الإضاءة": "Lighting",
    "طبيعية": "Natural",
    "ناعمة": "Soft",
    "فاتحة": "Bright",
    "نور": "Noor",
    "رامي": "Rami",
    "ليا": "Lia",
    "مركز التعلّم": "Learning center",
    "طور مهاراتك في لغة الإشارة بخطوات قصيرة ومتنوعة": "Build your sign language skills with short, varied lessons",
    "تقدّمك الأسبوعي": "Your weekly progress",
    "مستوى متقدم · المستوى 4": "Advanced · Level 4",
    "أكملت هدفك 4 مرات هذا الأسبوع": "You reached your goal 4 times this week",
    "28 يوماً": "28 days",
    "سلسلة التعلم": "Learning streak",
    "درس مكتمل": "Lessons completed",
    "المسار المقترح": "Suggested learning path",
    "المستوى المتوسط": "Intermediate level",
    "الحروف الأساسية": "The basics of fingerspelling",
    "تعرف على حروف لغة الإشارة المغربية": "Learn the letters of Moroccan Sign Language",
    "التحيات والتعارف": "Greetings and introductions",
    "السلام، شكراً، ومن فضلك": "Hello, thank you, and please",
    "مفردات الحياة اليومية": "Everyday vocabulary",
    "المنزل، الطعام، والمواصلات": "Home, food, and transportation",
    "دقائق": "minutes",
    "هدف اليوم": "Today's goal",
    "اقضِ 10 دقائق في التعلّم لفتح شارة اليوم": "Learn for 10 minutes to earn today's badge",
    "هذه الوحدة تساعدك على التعرف تدريجياً على المفردات الأساسية. راجع الإشارة، وكرّرها أمام المرآة، ثم أكمل الوحدة.": "This lesson introduces useful vocabulary step by step. Review each sign, practice it in front of a mirror, then complete the lesson.",
    "إكمال الدرس": "Complete lesson",
    "ليس الآن": "Not now",
    "مترجم لغة الإشارة المغربية": "Moroccan Sign Language translator",
    "أدخل الإشارة بالكاميرا أو اختر مقطعاً موثقاً، ثم اختر لغة النص.": "Use the camera or choose a verified clip, then select the text language.",
    "التعرّف والترجمة متوقفان حالياً: لا يتوفر نموذج مدرّب على لغة الإشارة المغربية أو مقاطع قاموس موثّقة في هذا الإصدار.": "Recognition and translation are not available yet: this version has no trained Moroccan Sign Language model or verified dictionary clips.",
    "الكاميرا": "Camera",
    "قاموس الفيديو": "Video dictionary",
    "معاينة الإشارة": "Sign preview",
    "شغّل الكاميرا لوضع اليد داخل الإطار. تتم المعاينة على الجهاز فقط.": "Turn on the camera and place your hand in the frame. Preview stays on your device.",
    "المعاينة فقط — لا يوجد نموذج تعرّف": "Preview only — no recognition model",
    "إيقاف الكاميرا": "Stop camera",
    "تشغيل الكاميرا": "Start camera",
    "لا توجد مقاطع إشارة بعد": "No sign clips yet",
    "أضف مقاطع لغة إشارة مغربية موثّقة ومرخّصة لعرض العلامة وحركتها هنا.": "Add verified, licensed Moroccan Sign Language clips to show signs and their movement here.",
    "رموز تواصل سريعة": "Quick communication phrases",
    "اختر رمزاً لعرض رسالة جاهزة. هذه رموز تواصل وليست إشارات يدوية موثّقة من LSM.": "Choose a phrase to display a ready-made message. These are communication phrases, not verified LSM signs.",
    "لغة النص الناتج": "Output text language",
    "النص الجاهز": "Ready-to-use text",
    "اختر رمزاً لعرض الرسالة هنا": "Choose a phrase to show its message here",
    "نسخ": "Copy",
    "نطق": "Speak",
    "تم النسخ": "Copied",
    "تم نسخ النص إلى الحافظة.": "Text copied to clipboard.",
    "إغلاق": "Close",
    "لم يتم منح إذن الكاميرا. يمكنك تغيير الإذن من إعدادات الجهاز.": "Camera permission was not granted. You can change it in device settings.",
    "تعذّر تشغيل الكاميرا. تحقق من أذونات الجهاز وحاول مجدداً.": "Could not start the camera. Check device permissions and try again.",
    "8 دقائق": "8 minutes",
    "12 دقيقة": "12 minutes",
    "15 دقيقة": "15 minutes",
    "25 دقيقة": "25 minutes",
    "20 دقيقة": "20 minutes",
    "18 دقيقة": "18 minutes",
    "6 دقائق": "6 minutes",
    "7 دقائق": "7 minutes",
    "11 دقيقة": "11 minutes",
    "أحتاج مساعدة": "I need help",
    "مرحباً": "Hello",
    "ماء": "Water",
    "الحمام": "Bathroom",
    "من فضلك": "Please",
    "شكراً": "Thank you",
    "ما فهمتش": "I don't understand",
    "أحتاج طبيباً": "I need a doctor",
    "نصيحة للتعلّم": "Learning tip",
    "تدرّب قليلاً كل يوم، وتحقّق من الإشارات من مصادر موثوقة.": "Practice a little each day and verify signs with trusted sources.",
    "كيف ترتّب حروف كلمة عربية مكتوبة؟": "How are the letters in a written Arabic word ordered?",
    "من اليسار إلى اليمين": "From left to right",
    "من اليمين إلى اليسار": "From right to left",
    "لا حاجة لترتيب الحروف": "There is no need to order the letters",
    "تبحث عن مرجع مغربي موثوق": "Check a trusted Moroccan reference",
    "تخمن الإشارة من شكل الشيء": "Guess the sign from the object's shape",
    "تفترض أن الإشارة عالمية": "Assume the sign is universal",
    "كيف تتحقق من مفردة منزلية جديدة؟": "How do you verify a new household word sign?",
    "ما الذي يجعل طلب المساعدة أوضح؟": "What makes a request for help clearer?",
    "إضافة تفاصيل كثيرة دفعة واحدة": "Adding too many details at once",
    "رسالة قصيرة ومباشرة": "A short, direct message",
    "عدم ذكر ما تحتاجه": "Not saying what you need",
    "مسارات التعلّم": "Learning paths",
    "تعلّم بخطوات واضحة": "Build your skills step by step",
    "تقدّمك في المسارات": "Your course progress",
    "اختر مساراً، أكمل وحداته، وتابع تقدّمك هنا.": "Choose a course, complete its units, and track your progress here.",
    "وحدات مكتملة": "Units completed",
    "وحدات": "Units",
    "دورات تعليمية": "Learning paths",
    "محتوى الدورة": "Course overview",
    "العودة للمسارات": "Back to learning paths",
    "المستوى": "Level",
    "المدة": "Duration",
    "مبتدئ": "Beginner",
    "الوحدات": "Course units",
    "ابدأ بالوحدة الأولى": "Start with the first unit",
    "ابدأ الوحدة": "Start unit",
    "تابع التعلّم": "Continue learning",
    "الوحدة الحالية": "Current unit",
    "النشاط العملي": "Practice activity",
    "تحقق من فهمك": "Check your understanding",
    "اختر أفضل إجابة": "Choose the best answer",
    "إجابة صحيحة، أحسنت!": "Correct answer — well done!",
    "ليست الإجابة الصحيحة بعد. راجع الفكرة وحاول مرة أخرى.": "Not quite. Review the lesson and try again.",
    "أكمل الوحدة": "Complete unit",
    "أكملت هذه الوحدة": "Unit completed",
    "التالي": "Next",
    "اكتملت الدورة": "Course completed",
    "لا تتوفر هنا حركات LSM موثقة": "Verified LSM signs are not included here",
    "ملاحظة حول دقة الإشارات": "Sign accuracy note",
    "هذا محتوى تمهيدي للتعلّم والتدريب. أشكال الحروف تختلف بين لغات الإشارة؛ استخدم مرجعاً مغربياً موثوقاً قبل اعتماد أي حركة يد.": "This is introductory learning content. Fingerspelling differs between sign languages; use a trusted Moroccan reference before practicing a handshape.",
    "تهجّي الأصابع يساعد على تمثيل الأسماء والمصطلحات عند الحاجة. لا توجد في هذا الإصدار رسوم أو مقاطع موثقة لحركات الحروف المغربية.": "Fingerspelling can represent names and terms when needed. This version does not include verified illustrations or clips of Moroccan letter signs.",
    "اختر اسمك واكتبه حرفاً حرفاً. تدرّب مع شريك باستخدام مرجع موثوق لحركات LSM.": "Write your name one letter at a time. Practice with a partner using a trusted LSM reference.",
    "متى يكون تهجّي الأصابع مفيداً؟": "When is fingerspelling useful?",
    "لتهجئة اسم أو مصطلح عند الحاجة": "To spell a name or term when needed",
    "لاستبدال كل لغة الإشارة بالكلام": "To replace all sign language with speech",
    "للتخمين من شكل اليد": "To guess from a handshape",
    "ترتيب الحروف العربية": "Arabic letter order",
    "قسّم كلمة قصيرة إلى حروفها. في الكتابة العربية يبدأ الترتيب من اليمين إلى اليسار؛ راجع الحروف قبل التدريب.": "Break a short word into letters. Arabic is written from right to left; review the letters before practicing.",
    "اكتب كلمة من ثلاثة أحرف ثم اقرأها ببطء. اتفق مع شريكك على مرجع LSM موثوق للأشكال.": "Write a three-letter word and read it slowly. Use a trusted LSM reference with your partner for handshapes.",
    "ما الذي يجب تأكيده قبل تقليد حركة حرف؟": "What should you verify before practicing a letter sign?",
    "أن الحركة موثقة في مرجع لغة الإشارة المستهدفة": "That it is verified for the target sign language",
    "أن الحركة متطابقة في جميع لغات الإشارة": "That it is identical in every sign language",
    "أن أسرع حركة هي الصحيحة": "That the fastest movement is correct",
    "مراجعة الوضوح": "Review for clarity",
    "راقب وضوح الحركة وسرعتها وموقع اليد. لا تعتبر المرآة بديلاً عن نموذج تعليمي موثوق.": "Check movement clarity, pace, and hand position. A mirror is not a substitute for a trusted learning reference.",
    "تدرّب ببطء أمام المرآة. أعد المحاولة مع إضاءة جيدة، ثم اطلب ملاحظات من شخص يعرف LSM.": "Practice slowly in a mirror with good lighting, then ask someone who knows LSM for feedback.",
    "ما أفضل طريقة لمراجعة حركة جديدة؟": "What is a good way to review a new sign?",
    "ممارستها ببطء والتحقق من مصدر موثوق": "Practice slowly and check a trusted source",
    "تسريع الحركة دون ملاحظة": "Speed up without checking",
    "الاعتماد على صورة عشوائية": "Rely on a random image",
    "ابدأ بتحية مناسبة": "Start with a respectful greeting",
    "ابدأ بالانتباه والاحترام. اختر تحية مناسبة للسياق وتأكد أن الطرف الآخر مستعد للتواصل.": "Begin respectfully. Choose a greeting that fits the context and make sure the other person is ready to communicate.",
    "تدرّب على تقديم نفسك كتابةً، ثم اتفق مع شريكك على الإشارات الصحيحة من مرجع LSM موثوق.": "Practice introducing yourself in writing, then confirm the signs with a trusted LSM reference.",
    "ما الخطوة المناسبة قبل بدء محادثة؟": "What should you do before starting a conversation?",
    "لفت الانتباه باحترام والتأكد من الاستعداد": "Get attention respectfully and check that they are ready",
    "مقاطعة الشخص من بعيد": "Interrupt from across the room",
    "افتراض أن الشخص فهمك": "Assume the person understood",
    "تبادل الأدوار": "Taking turns",
    "امنح كل شخص وقتاً للنظر والفهم والرد. اجعل الرسالة قصيرة، وأعد صياغتها عند الحاجة.": "Give each person time to look, understand, and respond. Keep messages short and rephrase when needed.",
    "جرّب حواراً قصيراً: رسالة واحدة، انتظار الرد، ثم سؤال للتأكد من الفهم.": "Try a short exchange: one message, wait for a reply, then check understanding.",
    "كيف تحافظ على وضوح الحوار؟": "How do you keep a conversation clear?",
    "رسالة قصيرة مع وقت كافٍ للرد": "A short message with enough time to respond",
    "تكرار الرسائل بسرعة": "Repeat messages quickly",
    "تغيير الموضوع قبل الرد": "Change the topic before a reply",
    "مراجعة عبارات التواصل": "Review communication phrases",
    "تعلّم معنى العبارة وسياق استخدامها. قد تختلف الإشارة بين المناطق والأشخاص.": "Learn what a phrase means and when to use it. Signs can vary by region and person.",
    "اختر عبارة يومية واكتب معناها. راجع إشارتها مع مستخدم LSM أو مصدر موثوق.": "Choose an everyday phrase and write its meaning. Verify its sign with an LSM user or trusted source.",
    "إذا لم تكن متأكداً من إشارة، ماذا تفعل؟": "What should you do if you are unsure of a sign?",
    "تسأل وتتحقق من مصدر موثوق": "Ask and check a trusted source",
    "تخترع إشارة وتقدمها كحقيقة": "Invent a sign and present it as fact",
    "تتجاهل اختلاف السياق": "Ignore the context",
    "التواصل في المواقف اليومية": "Everyday communication",
    "التعرّف على التهجئة بالأصابع": "Getting started with fingerspelling",
    "التنقّل وطلب المساعدة": "Getting around and asking for help",
    "المنزل والطعام": "Home and food",
    "ابدأ بالأشياء التي تستخدمها كل يوم. تعلّم المفردة ومعناها، ثم تحقق من الإشارة المناسبة للسياق المغربي.": "Start with things you use every day. Learn each word and its meaning, then verify the sign used in the Moroccan context.",
    "اختر خمسة أشياء حولك. اكتب أسماءها واسأل مستخدم LSM عن الإشارات الصحيحة لها.": "Choose five objects around you. Write their names and ask an LSM user to verify their signs.",
    "اكتب طلباً بسيطاً عن الاتجاهات أو المساعدة، ثم تدرّب على توضيحه خطوة بخطوة.": "Write a simple request for directions or help, then practice clarifying it step by step.",
    "في الأماكن العامة اجعل طلبك مباشراً، وأضف معلومة واحدة في كل مرة. استخدم الكتابة إذا كان ذلك أوضح للطرفين.": "In public, make your request direct and add one detail at a time. Use writing if it is clearer for both people.",
    "خطط لرسالتك واستخدم كلمات واضحة. اطلب التوضيح عند الحاجة ولا تفترض أن الجميع يستخدم الإشارات نفسها.": "Plan your message and use clear words. Ask for clarification and do not assume everyone uses the same signs.",
    "اكتب موقفاً يومياً مثل طلب المساعدة. حضّر رسالة قصيرة وخطة بديلة للكتابة.": "Write a daily scenario, such as asking for help. Prepare a short message and a written backup.",
    "ما الذي يساعد على تواصل شامل؟": "What supports accessible communication?",
    "سؤال الشخص عن الطريقة التي يفضلها": "Ask the person which communication method they prefer",
    "افتراض طريقة واحدة للجميع": "Assume one method works for everyone",
    "التحدث دون التأكد من الفهم": "Speak without checking for understanding",
  },
  Français: {
    "التواصل بلا حدود": "Communiquer sans limites",
    "الإعدادات": "Paramètres",
    "خصّص تجربتك لتناسب احتياجاتك اليومية": "Personnalisez votre expérience selon vos besoins quotidiens",
    "مستخدم نشط": "Utilisateur actif",
    "مستوى التعلّم: متقدم (المستوى ٤)": "Niveau d’apprentissage : avancé (niveau 4)",
    "مستوى التعلّم: مبتدئ": "Niveau d’apprentissage : débutant",
    "لغة الإشارة المغربية": "Langue des signes marocaine",
    "مسارات تعليمية": "Parcours d’apprentissage",
    "إشارة مترجمة": "Signes traduits",
    "١,٤٢٠": "1 420",
    "٢٨ يوماً": "28 jours",
    "التزام متواصل": "Série d’apprentissage",
    "الحساب والمعلومات": "Compte et informations",
    "تعديل الملف الشخصي": "Modifier le profil",
    "مستخدم Hear Me": "Utilisateur Hear Me",
    "الاسم والصورة والبريد الإلكتروني": "Nom, photo et e-mail",
    "شهادات الإنجاز وحالة العضوية": "Récompenses et adhésion",
    "عرض شارات التميز الأكاديمي": "Voir vos badges de réussite",
    "شهادات الإنجاز": "Récompenses",
    "لديك 12 درساً مكتملًا وشهادة تقدّم أسبوعية نشطة.": "Vous avez terminé 12 leçons et obtenu un certificat de progression hebdomadaire.",
    "اللغات والتفضيلات": "Langues et préférences",
    "لغة واجهة التطبيق": "Langue de l’application",
    "الإعداد الحالي:": "Réglage actuel :",
    "الدارجة المغربية": "Darija marocaine",
    "لغة الإشارة المغربية (LSM)": "Langue des signes marocaine (LSM)",
    "لغة الإشارة السعودية (SSL)": "Langue des signes saoudienne (SSL)",
    "لغة الإشارة الأمريكية (ASL)": "Langue des signes américaine (ASL)",
    "العربية (الفصحى)": "Arabe standard moderne",
    "العربية (اللهجة السعودية)": "Arabe (dialecte saoudien)",
    "English": "Anglais",
    "Français": "Français",
    "العربية": "Arabe",
    "٣": "3",
    "تغيير لغة العرض العامة": "Modifier la langue d’affichage",
    "هذه الصفحة قيد الإعداد وستتوفر قريباً.": "Cette page est en cours de préparation et sera bientôt disponible.",
    "لغة الإشارة الافتراضية": "Langue des signes par défaut",
    "القاموس المستخدم في شاشة الترجمة": "Dictionnaire utilisé dans l’écran de traduction",
    "لغة النطق والنص الافتراضية": "Langue vocale et textuelle par défaut",
    "مخرجات الصوت وتحويل الإشارات لنص": "Langue de la synthèse vocale et du texte",
    "المجسم الافتراضي": "Avatar signant",
    "مظهر وتخصيص المجسم": "Apparence et personnalisation de l’avatar",
    "اختيار الشخصية، الملابس، والإضاءة": "Choisissez le personnage, les vêtements et l’éclairage",
    "نور (المجسم الافتراضي)": "Nour (avatar par défaut)",
    "اليد المسيطرة: اليد ": "Main dominante : ",
    "اليسرى": "Gauche",
    "اليمنى": "Droite",
    "تعديل": "Modifier",
    "اليد المسيطرة بالإشارة": "Main dominante pour signer",
    "عكس اتجاه الحركة ليناسب مستخدم اليد اليسرى": "Inverser les mouvements pour les gauchers",
    "الخصوصية وأمان البيانات": "Confidentialité et sécurité des données",
    "المعالجة المحلية على الجهاز": "Traitement sur l’appareil",
    "تحليل إطارات الكاميرا على الهاتف دون إرسال الفيديو للخوادم.": "Analysez les images de la caméra sur votre téléphone sans envoyer la vidéo à un serveur.",
    "تخزين المحادثات محلياً": "Stocker les conversations sur cet appareil",
    "حفظ سجل الترجمات على ذاكرة الهاتف مع تشفير كامل.": "Enregistrer l’historique des traductions sur votre téléphone avec chiffrement.",
    "إدارة أذونات الكاميرا والميكروفون": "Gérer les autorisations de la caméra et du micro",
    "التحكم في صلاحيات النظام في أي وقت": "Gérer les autorisations système à tout moment",
    "أذونات الجهاز": "Autorisations de l’appareil",
    "اختر الإعدادات لفتح صلاحيات التطبيق.": "Ouvrez les paramètres pour gérer les autorisations de l’application.",
    "إلغاء": "Annuler",
    "إغلاق اختيار اللغة": "Fermer le choix de la langue",
    "إغلاق الاختيار": "Fermer la sélection",
    "إغلاق تعديل الملف": "Fermer la modification du profil",
    "تبديل الكاميرا": "Changer de caméra",
    "فتح الإعدادات": "Ouvrir les paramètres",
    "تعذّر فتح الإعدادات": "Impossible d’ouvrir les paramètres",
    "المظهر وسهولة الوصول": "Apparence et accessibilité",
    "مظهر الواجهة": "Apparence de l’application",
    "فاتح / داكن لتوفير الطاقة والراحة البصرية": "Mode clair ou sombre pour le confort visuel",
    "فاتح": "Clair",
    "داكن": "Sombre",
    "ردود الفعل اللمسية والاهتزاز": "Retour haptique et vibration",
    "اهتزاز لطيف عند التعرف على إشارة يد جديدة.": "Une légère vibration lorsqu’un nouveau signe est reconnu.",
    "تباين فائق للنصوص الإرشادية": "Contraste élevé pour les instructions",
    "زيادة وضوح الخطوط لسهولة القراءة السريعة.": "Améliore la lisibilité du texte.",
    "تسجيل الخروج من الحساب": "Se déconnecter",
    "تسجيل الخروج؟": "Se déconnecter ?",
    "سيتم إنهاء جلستك الحالية على هذا الجهاز.": "Votre session sur cet appareil va se terminer.",
    "تسجيل الخروج": "Se déconnecter",
    "تم تسجيل الخروج": "Déconnexion effectuée",
    "تمت إعادة إعدادات الجهاز إلى الوضع الافتراضي.": "Les paramètres de l’appareil ont été réinitialisés.",
    "تطبيق Hear Me - الإصدار 1.0.0": "Application Hear Me - Version 1.0.0",
    "مشروع تخرج مبتكر بكلية العلوم عين الشق (FSAC)": "Projet de fin d’études innovant à la Faculté des sciences d’Aïn Chock (FSAC)",
    "مكرّس لتمكين التواصل الحي ودعم مجتمع الصم وضعاف السمع": "Pour faciliter la communication et soutenir les personnes sourdes et malentendantes",
    "الاسم": "Nom",
    "البريد الإلكتروني": "Adresse e-mail",
    "بيانات غير مكتملة": "Informations incomplètes",
    "أدخل اسماً وبريدًا إلكترونيًا صحيحًا.": "Saisissez un nom et une adresse e-mail valide.",
    "حفظ التغييرات": "Enregistrer les modifications",
    "ترجمة": "Traduire",
    "تعلّم": "Apprendre",
    "المجسم": "Avatar",
    "الإشعارات": "Notifications",
    "لا توجد إشعارات جديدة.": "Aucune nouvelle notification.",
    "اختر شخصية الإشارة واتجاهها والإضاءة المناسبة": "Choisissez le personnage, le sens des signes et l’éclairage",
    "إضاءة ": " éclairage ",
    " · إضاءة ": " · Éclairage ",
    "اختيار الشخصية": "Choisir un personnage",
    "المظهر الكلاسيكي": "Style classique",
    "نبرة رسمية": "Style formel",
    "نبرة ودودة": "Style amical",
    "اليد المسيطرة": "Main dominante",
    "تحديد اتجاه حركة الإشارة": "Définir le sens des mouvements",
    "الإضاءة": "Éclairage",
    "طبيعية": "Naturel",
    "ناعمة": "Doux",
    "فاتحة": "Clair",
    "نور": "Nour",
    "رامي": "Rami",
    "ليا": "Lia",
    "مركز التعلّم": "Centre d’apprentissage",
    "طور مهاراتك في لغة الإشارة بخطوات قصيرة ومتنوعة": "Développez vos compétences en langue des signes avec de courtes leçons variées",
    "تقدّمك الأسبوعي": "Votre progression hebdomadaire",
    "مستوى متقدم · المستوى 4": "Avancé · Niveau 4",
    "أكملت هدفك 4 مرات هذا الأسبوع": "Vous avez atteint votre objectif 4 fois cette semaine",
    "28 يوماً": "28 jours",
    "سلسلة التعلم": "Série d’apprentissage",
    "درس مكتمل": "Leçons terminées",
    "المسار المقترح": "Parcours suggéré",
    "المستوى المتوسط": "Niveau intermédiaire",
    "الحروف الأساسية": "Alphabet manuel",
    "تعرف على حروف لغة الإشارة المغربية": "Découvrez l’alphabet de la langue des signes marocaine",
    "التحيات والتعارف": "Salutations et présentations",
    "السلام، شكراً، ومن فضلك": "Bonjour, merci et s’il vous plaît",
    "مفردات الحياة اليومية": "Vocabulaire du quotidien",
    "المنزل، الطعام، والمواصلات": "Maison, nourriture et transports",
    "دقائق": "minutes",
    "هدف اليوم": "Objectif du jour",
    "اقضِ 10 دقائق في التعلّم لفتح شارة اليوم": "Apprenez pendant 10 minutes pour obtenir le badge du jour",
    "هذه الوحدة تساعدك على التعرف تدريجياً على المفردات الأساسية. راجع الإشارة، وكرّرها أمام المرآة، ثم أكمل الوحدة.": "Cette leçon vous présente le vocabulaire étape par étape. Observez chaque signe, entraînez-vous devant un miroir, puis terminez la leçon.",
    "إكمال الدرس": "Terminer la leçon",
    "ليس الآن": "Pas maintenant",
    "مترجم لغة الإشارة المغربية": "Traducteur de langue des signes marocaine",
    "أدخل الإشارة بالكاميرا أو اختر مقطعاً موثقاً، ثم اختر لغة النص.": "Utilisez la caméra ou choisissez une vidéo vérifiée, puis sélectionnez la langue du texte.",
    "التعرّف والترجمة متوقفان حالياً: لا يتوفر نموذج مدرّب على لغة الإشارة المغربية أو مقاطع قاموس موثّقة في هذا الإصدار.": "La reconnaissance et la traduction ne sont pas encore disponibles : cette version ne dispose pas de modèle entraîné ni de vidéos vérifiées.",
    "الكاميرا": "Caméra",
    "قاموس الفيديو": "Dictionnaire vidéo",
    "معاينة الإشارة": "Aperçu du signe",
    "شغّل الكاميرا لوضع اليد داخل الإطار. تتم المعاينة على الجهاز فقط.": "Activez la caméra et placez votre main dans le cadre. L’aperçu reste sur votre appareil.",
    "المعاينة فقط — لا يوجد نموذج تعرّف": "Aperçu uniquement — aucun modèle de reconnaissance",
    "إيقاف الكاميرا": "Arrêter la caméra",
    "تشغيل الكاميرا": "Démarrer la caméra",
    "لا توجد مقاطع إشارة بعد": "Aucune vidéo de signe pour le moment",
    "أضف مقاطع لغة إشارة مغربية موثّقة ومرخّصة لعرض العلامة وحركتها هنا.": "Ajoutez des vidéos vérifiées et autorisées pour afficher les signes marocains ici.",
    "رموز تواصل سريعة": "Phrases de communication rapides",
    "اختر رمزاً لعرض رسالة جاهزة. هذه رموز تواصل وليست إشارات يدوية موثّقة من LSM.": "Choisissez une phrase prête à l’emploi. Ce ne sont pas des signes LSM vérifiés.",
    "لغة النص الناتج": "Langue du texte",
    "النص الجاهز": "Texte prêt à l’emploi",
    "اختر رمزاً لعرض الرسالة هنا": "Choisissez une phrase pour afficher le message ici",
    "نسخ": "Copier",
    "نطق": "Écouter",
    "تم النسخ": "Copié",
    "تم نسخ النص إلى الحافظة.": "Le texte a été copié dans le presse-papiers.",
    "إغلاق": "Fermer",
    "لم يتم منح إذن الكاميرا. يمكنك تغيير الإذن من إعدادات الجهاز.": "L’autorisation de la caméra a été refusée. Vous pouvez la modifier dans les paramètres.",
    "تعذّر تشغيل الكاميرا. تحقق من أذونات الجهاز وحاول مجدداً.": "Impossible de démarrer la caméra. Vérifiez les autorisations et réessayez.",
    "8 دقائق": "8 minutes",
    "12 دقيقة": "12 minutes",
    "15 دقيقة": "15 minutes",
    "25 دقيقة": "25 minutes",
    "20 دقيقة": "20 minutes",
    "18 دقيقة": "18 minutes",
    "6 دقائق": "6 minutes",
    "7 دقائق": "7 minutes",
    "11 دقيقة": "11 minutes",
    "مرحباً": "Bonjour",
    "أحتاج مساعدة": "J’ai besoin d’aide",
    "ماء": "Eau",
    "الحمام": "Toilettes",
    "من فضلك": "S’il vous plaît",
    "شكراً": "Merci",
    "ما فهمتش": "Je ne comprends pas",
    "أحتاج طبيباً": "J’ai besoin d’un médecin",
    "نصيحة للتعلّم": "Conseil d’apprentissage",
    "تدرّب قليلاً كل يوم، وتحقّق من الإشارات من مصادر موثوقة.": "Entraînez-vous un peu chaque jour et vérifiez les signes auprès de sources fiables.",
    "كيف ترتّب حروف كلمة عربية مكتوبة؟": "Dans quel ordre lire les lettres d’un mot arabe écrit ?",
    "من اليسار إلى اليمين": "De gauche à droite",
    "من اليمين إلى اليسار": "De droite à gauche",
    "لا حاجة لترتيب الحروف": "Il n’est pas nécessaire d’ordonner les lettres",
    "تبحث عن مرجع مغربي موثوق": "Consulter une source marocaine fiable",
    "تخمن الإشارة من شكل الشيء": "Deviner le signe à partir de la forme de l’objet",
    "تفترض أن الإشارة عالمية": "Supposer que le signe est universel",
    "كيف تتحقق من مفردة منزلية جديدة؟": "Comment vérifier un nouveau signe lié à la maison ?",
    "ما الذي يجعل طلب المساعدة أوضح؟": "Qu’est-ce qui rend une demande d’aide plus claire ?",
    "إضافة تفاصيل كثيرة دفعة واحدة": "Ajouter trop de détails à la fois",
    "رسالة قصيرة ومباشرة": "Un message court et direct",
    "عدم ذكر ما تحتاجه": "Ne pas préciser ce dont vous avez besoin",
    "مسارات التعلّم": "Parcours d’apprentissage",
    "تعلّم بخطوات واضحة": "Progressez étape par étape",
    "تقدّمك في المسارات": "Votre progression dans les parcours",
    "اختر مساراً، أكمل وحداته، وتابع تقدّمك هنا.": "Choisissez un parcours, terminez ses unités et suivez votre progression ici.",
    "وحدات مكتملة": "Unités terminées",
    "وحدات": "Unités",
    "دورات تعليمية": "Parcours",
    "محتوى الدورة": "Présentation du parcours",
    "العودة للمسارات": "Retour aux parcours",
    "المستوى": "Niveau",
    "المدة": "Durée",
    "مبتدئ": "Débutant",
    "الوحدات": "Unités du parcours",
    "ابدأ بالوحدة الأولى": "Commencer par la première unité",
    "ابدأ الوحدة": "Commencer l’unité",
    "تابع التعلّم": "Continuer",
    "الوحدة الحالية": "Unité actuelle",
    "النشاط العملي": "Exercice pratique",
    "تحقق من فهمك": "Vérifiez votre compréhension",
    "اختر أفضل إجابة": "Choisissez la meilleure réponse",
    "إجابة صحيحة، أحسنت!": "Bonne réponse — bravo !",
    "ليست الإجابة الصحيحة بعد. راجع الفكرة وحاول مرة أخرى.": "Pas encore. Relisez la leçon et réessayez.",
    "أكمل الوحدة": "Terminer l’unité",
    "أكملت هذه الوحدة": "Unité terminée",
    "التالي": "Suivant",
    "اكتملت الدورة": "Parcours terminé",
    "لا تتوفر هنا حركات LSM موثقة": "Aucun signe LSM vérifié n’est inclus ici",
    "ملاحظة حول دقة الإشارات": "À propos de la précision des signes",
    "هذا محتوى تمهيدي للتعلّم والتدريب. أشكال الحروف تختلف بين لغات الإشارة؛ استخدم مرجعاً مغربياً موثوقاً قبل اعتماد أي حركة يد.": "Ce contenu est introductif. L’alphabet manuel varie selon les langues des signes ; consultez une source marocaine fiable avant de pratiquer un mouvement.",
    "تهجّي الأصابع يساعد على تمثيل الأسماء والمصطلحات عند الحاجة. لا توجد في هذا الإصدار رسوم أو مقاطع موثقة لحركات الحروف المغربية.": "L’épellation manuelle peut représenter des noms et des termes. Cette version ne contient pas d’illustrations ou de vidéos vérifiées des lettres marocaines.",
    "اختر اسمك واكتبه حرفاً حرفاً. تدرّب مع شريك باستخدام مرجع موثوق لحركات LSM.": "Écrivez votre nom lettre par lettre. Entraînez-vous avec un partenaire et une source LSM fiable.",
    "متى يكون تهجّي الأصابع مفيداً؟": "Quand l’épellation manuelle est-elle utile ?",
    "لتهجئة اسم أو مصطلح عند الحاجة": "Pour épeler un nom ou un terme au besoin",
    "لاستبدال كل لغة الإشارة بالكلام": "Pour remplacer toute la langue des signes par la parole",
    "للتخمين من شكل اليد": "Pour deviner à partir de la forme de la main",
    "ترتيب الحروف العربية": "Ordre des lettres arabes",
    "قسّم كلمة قصيرة إلى حروفها. في الكتابة العربية يبدأ الترتيب من اليمين إلى اليسار؛ راجع الحروف قبل التدريب.": "Décomposez un mot court en lettres. L’arabe s’écrit de droite à gauche ; révisez les lettres avant l’exercice.",
    "اكتب كلمة من ثلاثة أحرف ثم اقرأها ببطء. اتفق مع شريكك على مرجع LSM موثوق للأشكال.": "Écrivez un mot de trois lettres et lisez-le lentement. Vérifiez les formes avec une source LSM fiable.",
    "ما الذي يجب تأكيده قبل تقليد حركة حرف؟": "Que vérifier avant de reproduire un signe ?",
    "أن الحركة موثقة في مرجع لغة الإشارة المستهدفة": "Qu’il est vérifié pour la langue des signes visée",
    "أن الحركة متطابقة في جميع لغات الإشارة": "Qu’il est identique dans toutes les langues des signes",
    "أن أسرع حركة هي الصحيحة": "Que le mouvement le plus rapide est correct",
    "مراجعة الوضوح": "Vérifier la clarté",
    "راقب وضوح الحركة وسرعتها وموقع اليد. لا تعتبر المرآة بديلاً عن نموذج تعليمي موثوق.": "Observez la clarté, la vitesse et la position de la main. Le miroir ne remplace pas une source fiable.",
    "تدرّب ببطء أمام المرآة. أعد المحاولة مع إضاءة جيدة، ثم اطلب ملاحظات من شخص يعرف LSM.": "Entraînez-vous lentement devant un miroir bien éclairé, puis demandez l’avis d’une personne qui connaît la LSM.",
    "ما أفضل طريقة لمراجعة حركة جديدة؟": "Comment réviser un nouveau signe ?",
    "ممارستها ببطء والتحقق من مصدر موثوق": "Le pratiquer lentement et vérifier une source fiable",
    "تسريع الحركة دون ملاحظة": "Accélérer sans observer",
    "الاعتماد على صورة عشوائية": "Se fier à une image au hasard",
    "ابدأ بتحية مناسبة": "Commencer par une salutation respectueuse",
    "ابدأ بالانتباه والاحترام. اختر تحية مناسبة للسياق وتأكد أن الطرف الآخر مستعد للتواصل.": "Commencez avec respect. Choisissez une salutation adaptée et assurez-vous que l’autre personne est prête à communiquer.",
    "تدرّب على تقديم نفسك كتابةً، ثم اتفق مع شريكك على الإشارات الصحيحة من مرجع LSM موثوق.": "Entraînez-vous à vous présenter par écrit, puis vérifiez les signes avec une source LSM fiable.",
    "ما الخطوة المناسبة قبل بدء محادثة؟": "Que faire avant de commencer une conversation ?",
    "لفت الانتباه باحترام والتأكد من الاستعداد": "Attirer l’attention avec respect et vérifier que la personne est prête",
    "مقاطعة الشخص من بعيد": "Interrompre la personne de loin",
    "افتراض أن الشخص فهمك": "Supposer que la personne vous a compris",
    "تبادل الأدوار": "Prendre son tour",
    "امنح كل شخص وقتاً للنظر والفهم والرد. اجعل الرسالة قصيرة، وأعد صياغتها عند الحاجة.": "Laissez à chacun le temps de regarder, comprendre et répondre. Soyez bref et reformulez au besoin.",
    "جرّب حواراً قصيراً: رسالة واحدة، انتظار الرد، ثم سؤال للتأكد من الفهم.": "Essayez un court échange : un message, attendez la réponse, puis vérifiez la compréhension.",
    "كيف تحافظ على وضوح الحوار؟": "Comment garder une conversation claire ?",
    "رسالة قصيرة مع وقت كافٍ للرد": "Un message court et assez de temps pour répondre",
    "تكرار الرسائل بسرعة": "Répéter les messages rapidement",
    "تغيير الموضوع قبل الرد": "Changer de sujet avant la réponse",
    "مراجعة عبارات التواصل": "Réviser les phrases de communication",
    "تعلّم معنى العبارة وسياق استخدامها. قد تختلف الإشارة بين المناطق والأشخاص.": "Apprenez le sens et le contexte d’une phrase. Les signes peuvent varier selon les régions et les personnes.",
    "اختر عبارة يومية واكتب معناها. راجع إشارتها مع مستخدم LSM أو مصدر موثوق.": "Choisissez une phrase du quotidien et notez son sens. Vérifiez le signe auprès d’une personne LSM ou d’une source fiable.",
    "إذا لم تكن متأكداً من إشارة، ماذا تفعل؟": "Que faire si vous n’êtes pas sûr d’un signe ?",
    "تسأل وتتحقق من مصدر موثوق": "Demander et vérifier une source fiable",
    "تخترع إشارة وتقدمها كحقيقة": "Inventer un signe et le présenter comme vrai",
    "تتجاهل اختلاف السياق": "Ignorer le contexte",
    "التواصل في المواقف اليومية": "Communiquer au quotidien",
    "التعرّف على التهجئة بالأصابع": "Découvrir l’épellation manuelle",
    "التنقّل وطلب المساعدة": "Se déplacer et demander de l’aide",
    "المنزل والطعام": "Maison et nourriture",
    "ابدأ بالأشياء التي تستخدمها كل يوم. تعلّم المفردة ومعناها، ثم تحقق من الإشارة المناسبة للسياق المغربي.": "Commencez par les choses que vous utilisez chaque jour. Apprenez le mot et son sens, puis vérifiez le signe adapté au contexte marocain.",
    "اختر خمسة أشياء حولك. اكتب أسماءها واسأل مستخدم LSM عن الإشارات الصحيحة لها.": "Choisissez cinq objets autour de vous. Écrivez leurs noms et demandez à une personne qui utilise la LSM de vérifier les signes appropriés.",
    "اكتب طلباً بسيطاً عن الاتجاهات أو المساعدة، ثم تدرّب على توضيحه خطوة بخطوة.": "Rédigez une demande simple pour demander votre chemin ou de l’aide, puis entraînez-vous à la préciser étape par étape.",
    "في الأماكن العامة اجعل طلبك مباشراً، وأضف معلومة واحدة في كل مرة. استخدم الكتابة إذا كان ذلك أوضح للطرفين.": "Dans les lieux publics, formulez votre demande clairement et ajoutez une information à la fois. Écrivez si cela facilite les échanges.",
    "خطط لرسالتك واستخدم كلمات واضحة. اطلب التوضيح عند الحاجة ولا تفترض أن الجميع يستخدم الإشارات نفسها.": "Préparez votre message et utilisez des mots clairs. Demandez des précisions et ne supposez pas que tout le monde utilise les mêmes signes.",
    "اكتب موقفاً يومياً مثل طلب المساعدة. حضّر رسالة قصيرة وخطة بديلة للكتابة.": "Imaginez une situation quotidienne, comme demander de l’aide. Préparez un message bref et une solution écrite.",
    "ما الذي يساعد على تواصل شامل؟": "Qu’est-ce qui favorise une communication accessible ?",
    "سؤال الشخص عن الطريقة التي يفضلها": "Demander à la personne sa méthode préférée",
    "افتراض طريقة واحدة للجميع": "Supposer qu’une seule méthode convient à tous",
    "التحدث دون التأكد من الفهم": "Parler sans vérifier la compréhension",
  },
};

function translate(value, language) {
  return translations[language]?.[value] || value;
}

function showLocalizedAlert(language, title, message, buttons) {
  Alert.alert(
    translate(title, language),
    translate(message, language),
    buttons?.map((button) => ({ ...button, text: translate(button.text, language) })),
  );
}

const initialPreferences = {
  localProcessing: true,
  localStorage: true,
  haptics: true,
  highContrast: false,
};

const TARGET_LANGUAGES = [
  { id: "ary", label: "الدارجة المغربية" },
  { id: "en", label: "English" },
  { id: "ar", label: "العربية" },
  { id: "fr", label: "Français" },
];

const QUICK_PHRASES = [
  { id: "hello", icon: "waving-hand", label: "مرحباً", text: { ary: "سلام", en: "Hello", ar: "مرحباً", fr: "Bonjour" } },
  { id: "help", icon: "help-outline", label: "أحتاج مساعدة", text: { ary: "كنحتاج المساعدة", en: "I need help", ar: "أحتاج إلى مساعدة", fr: "J'ai besoin d'aide" } },
  { id: "water", icon: "water-drop", label: "ماء", text: { ary: "بغيت الماء", en: "I need water", ar: "أريد ماءً", fr: "Je voudrais de l'eau" } },
  { id: "bathroom", icon: "wc", label: "الحمام", text: { ary: "فين الحمّام؟", en: "Where is the bathroom?", ar: "أين دورة المياه؟", fr: "Où sont les toilettes ?" } },
  { id: "please", icon: "pan-tool", label: "من فضلك", text: { ary: "عافاك", en: "Please", ar: "من فضلك", fr: "S'il vous plaît" } },
  { id: "thanks", icon: "favorite", label: "شكراً", text: { ary: "شكراً", en: "Thank you", ar: "شكراً", fr: "Merci" } },
  { id: "understand", icon: "chat", label: "ما فهمتش", text: { ary: "ما فهمتش", en: "I don't understand", ar: "لا أفهم", fr: "Je ne comprends pas" } },
  { id: "doctor", icon: "local-hospital", label: "أحتاج طبيباً", text: { ary: "خاصني طبيب", en: "I need a doctor", ar: "أحتاج إلى طبيب", fr: "J'ai besoin d'un médecin" } },
];

function Text({ children, style, ...props }) {
  const language = useContext(LanguageContext);
  const resolvedStyle = StyleSheet.flatten(style) || {};
  const weight = Number(resolvedStyle.fontWeight || 400);
  const fontFamily =
    weight >= 700
      ? "Cairo_700Bold"
      : weight >= 600
        ? "Cairo_600SemiBold"
        : "Cairo_400Regular";

  const isArabic = language === "العربية";
  const textAlign = !isArabic && resolvedStyle.textAlign === "right" ? "left" : resolvedStyle.textAlign;
  const translateNode = (node) => {
    if (typeof node === "string") return translate(node, language);
    if (Array.isArray(node)) return node.map(translateNode);
    return node;
  };
  return (
    <NativeText {...props} style={[style, { fontFamily, writingDirection: resolvedStyle.writingDirection || (isArabic ? "rtl" : "ltr"), textAlign }]}>
      {translateNode(children)}
    </NativeText>
  );
}

function View({ style, ...props }) {
  const language = useContext(LanguageContext);
  const resolvedStyle = StyleSheet.flatten(style) || {};
  const direction = language !== "العربية" && resolvedStyle.flexDirection === "row-reverse"
    ? { flexDirection: "row" }
    : undefined;
  return <NativeView {...props} style={direction ? [style, direction] : style} />;
}

function HearMeApp() {
  const [fontsLoaded, fontError] = useFonts({
    Cairo_400Regular,
    Cairo_600SemiBold,
    Cairo_700Bold,
  });
  const [darkMode, setDarkMode] = useState(false);
  const [leftHanded, setLeftHanded] = useState(false);
  const [preferences, setPreferences] = useState(initialPreferences);
  const [interfaceLanguage, setInterfaceLanguage] = useState("العربية");
  const [signLanguage, setSignLanguage] = useState("لغة الإشارة المغربية (LSM)");
  const [speechLanguage, setSpeechLanguage] = useState("العربية (الفصحى)");
  const [activeTab, setActiveTab] = useState("translate");
  const [profileName, setProfileName] = useState("مستخدم Hear Me");
  const [profileEmail, setProfileEmail] = useState("user@hearme.app");
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileDraft, setProfileDraft] = useState({ name: profileName, email: profileEmail });
  const [selectionModal, setSelectionModal] = useState(null);
  const [avatarPreset, setAvatarPreset] = useState("نور");
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("hear-me-settings")
      .then((saved) => {
        if (!saved) return;
        const value = JSON.parse(saved);
        setDarkMode(Boolean(value.darkMode));
        setLeftHanded(Boolean(value.leftHanded));
        setPreferences({ ...initialPreferences, ...(value.preferences || {}) });
        setInterfaceLanguage(value.interfaceLanguage || "العربية");
        setSignLanguage(value.signLanguage || "لغة الإشارة المغربية (LSM)");
        setSpeechLanguage(value.speechLanguage || "العربية (الفصحى)");
        setProfileName(value.profileName === "سارة أحمد" ? "مستخدم Hear Me" : value.profileName || "مستخدم Hear Me");
        setProfileEmail(value.profileEmail === "sarah.ahmed@example.com" ? "user@hearme.app" : value.profileEmail || "user@hearme.app");
        setAvatarPreset(value.avatarPreset || "نور");
      })
      .catch((error) => console.warn("Could not load saved settings", error))
      .finally(() => setSettingsLoaded(true));
  }, []);

  useEffect(() => {
    if (!settingsLoaded) return;
    AsyncStorage.setItem("hear-me-settings", JSON.stringify({
      darkMode,
      leftHanded,
      preferences,
      interfaceLanguage,
      signLanguage,
      speechLanguage,
      profileName,
      profileEmail,
      avatarPreset,
    })).catch((error) => console.warn("Could not save settings", error));
  }, [settingsLoaded, darkMode, leftHanded, preferences, interfaceLanguage, signLanguage, speechLanguage, profileName, profileEmail, avatarPreset]);
  const baseColors = darkMode ? darkColors : lightColors;
  const colors = preferences.highContrast
    ? {
        ...baseColors,
        muted: darkMode ? "#f0f3f8" : "#30333b",
        line: darkMode ? "#6d7890" : "#6b707a",
      }
    : baseColors;

  if (fontError) throw fontError;
  if (!fontsLoaded) {
    return <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} />;
  }

  const updatePreference = (key, value) => {
    setPreferences((current) => ({ ...current, [key]: value }));
  };

  const showUnavailable = (label) =>
    showLocalizedAlert(interfaceLanguage, label, "هذه الصفحة قيد الإعداد وستتوفر قريباً.");

  const settingRow = ({
    icon,
    title,
    description,
    value,
    color = "neutral",
    onPress,
  }) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress || (() => showUnavailable(title))}
      style={({ pressed }) => [
        styles.settingRow,
        { borderBottomColor: colors.line, backgroundColor: pressed ? colors.pressed : colors.card },
      ]}
    >
      <View style={styles.rowStart}>
        <IconTile icon={icon} color={color} colors={colors} />
        <View style={styles.rowCopy}>
          <Text style={[styles.rowTitle, { color: colors.text }]}>{title}</Text>
              <Text style={[styles.rowDescription, { color: colors.muted }]}>{description}</Text>
        </View>
      </View>
      <MaterialIcons name="chevron-left" size={23} color={colors.outline} />
    </Pressable>
  );

  const toggleRow = ({ icon, title, description, setting, color = "neutral" }) => (
    <View style={[styles.toggleRow, { borderBottomColor: colors.line, backgroundColor: colors.card }]}>
      <View style={styles.rowStart}>
        <IconTile icon={icon} color={color} colors={colors} />
        <View style={styles.rowCopy}>
          <Text style={[styles.rowTitle, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.rowDescription, { color: colors.muted }]}>{description}</Text>
        </View>
      </View>
      <Switch
        accessibilityLabel={title}
        value={preferences[setting]}
        onValueChange={(value) => updatePreference(setting, value)}
        trackColor={{ false: colors.switchOff, true: colors.blue }}
        thumbColor="#ffffff"
        ios_backgroundColor={colors.switchOff}
      />
    </View>
  );

  return (
    <LanguageContext.Provider value={interfaceLanguage}>
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={["top", "right", "bottom", "left"]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      <View style={[styles.app, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { backgroundColor: colors.background, borderBottomColor: colors.line }]}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Image source={hearMeMark} style={styles.brandLogo} resizeMode="cover" />
            </View>
            <View>
              <Text style={[styles.brandName, { color: colors.primary }]}>Hear Me</Text>
              <Text style={[styles.brandPage, { color: colors.blue }]}>التواصل بلا حدود</Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              accessibilityLabel="الإشعارات"
              onPress={() => showLocalizedAlert(interfaceLanguage, "الإشعارات", "لا توجد إشعارات جديدة.")}
              style={styles.iconButton}
            >
              <MaterialIcons name="notifications-none" size={25} color={colors.muted} />
            </Pressable>
            <AvatarBadge name={avatarPreset} size={38} style={styles.headerAvatar} />
          </View>
        </View>

        {activeTab === "translate" ? (
          <SignInputScreen colors={colors} />
        ) : activeTab === "learn" ? (
          <LearnScreen colors={colors} />
        ) : activeTab === "avatar" ? (
          <AvatarScreen
            colors={colors}
            preset={avatarPreset}
            setPreset={setAvatarPreset}
            leftHanded={leftHanded}
            setLeftHanded={setLeftHanded}
          />
        ) : (
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
          <View style={styles.pageHeading}>
            <Text accessibilityRole="header" style={[styles.pageTitle, { color: colors.primary }]}>الإعدادات</Text>
            <Text style={[styles.pageSubtitle, { color: colors.muted }]}>خصّص تجربتك لتناسب احتياجاتك اليومية</Text>
          </View>

          <View style={[styles.card, styles.profileCard, { backgroundColor: colors.card, borderColor: colors.line }]}>
            <View style={styles.profileTop}>
              <View style={styles.profileImageWrap}>
                {profileName === "مستخدم Hear Me" ? (
                  <Image
                    source={hearMeProfileIcon}
                    style={styles.profileImage}
                    resizeMode="contain"
                    accessibilityLabel={profileName}
                  />
                ) : (
                  <AvatarBadge name={avatarPreset} size={72} style={styles.profileImage} />
                )}
                <View style={styles.verified}>
                  <MaterialIcons name="verified" size={15} color="#ffffff" />
                </View>
              </View>
              <View style={styles.profileCopy}>
                <View style={styles.nameAndBadge}>
                  <Text style={[styles.profileName, { color: colors.text }]}>{profileName}</Text>
                  <Text style={styles.statusBadge}>مستخدم نشط</Text>
                </View>
                <Text style={[styles.email, { color: colors.muted }]}>{profileEmail}</Text>
                <View style={styles.levelRow}>
                  <MaterialIcons name="pan-tool" size={16} color={colors.blue} />
                  <Text style={[styles.levelText, { color: colors.blue }]}>مستوى التعلّم: مبتدئ</Text>
                </View>
              </View>
            </View>
            <View style={[styles.stats, { backgroundColor: colors.subtle }]}>
                <Stat icon="pan-tool" value="LSM" label="لغة الإشارة المغربية" colors={colors} />
                <Stat icon="school" value="٣" label="مسارات تعليمية" colors={colors} />
            </View>
          </View>

          <Section title="الحساب والمعلومات" colors={colors}>
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.line }]}>
              {settingRow({
                icon: "manage-accounts",
                title: "تعديل الملف الشخصي",
                description: "الاسم والصورة والبريد الإلكتروني",
                color: "pale",
                onPress: () => {
                  setProfileDraft({ name: profileName, email: profileEmail });
                  setProfileModalOpen(true);
                },
              })}
              {settingRow({
                icon: "card-membership",
                title: "شهادات الإنجاز وحالة العضوية",
                description: "عرض شارات التميز الأكاديمي",
                onPress: () => showLocalizedAlert(interfaceLanguage, "شهادات الإنجاز", "لديك 12 درساً مكتملًا وشهادة تقدّم أسبوعية نشطة."),
              })}
            </View>
          </Section>

          <Section title="اللغات والتفضيلات" colors={colors}>
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.line }]}>
              <PreferenceRow icon="language" title="لغة واجهة التطبيق" description="تغيير لغة العرض العامة" value={interfaceLanguage} colors={colors} onPress={() => setSelectionModal({ title: "لغة واجهة التطبيق", value: interfaceLanguage, options: ["العربية", "English", "Français"], onSelect: setInterfaceLanguage })} />
              <PreferenceRow icon="pan-tool" title="لغة الإشارة الافتراضية" description="القاموس المستخدم في شاشة الترجمة" value={signLanguage} colors={colors} onPress={() => setSelectionModal({ title: "لغة الإشارة الافتراضية", value: signLanguage, options: ["لغة الإشارة المغربية (LSM)", "لغة الإشارة السعودية (SSL)", "لغة الإشارة الأمريكية (ASL)"], onSelect: setSignLanguage })} />
              <PreferenceRow icon="record-voice-over" title="لغة النطق والنص الافتراضية" description="مخرجات الصوت وتحويل الإشارات لنص" value={speechLanguage} colors={colors} onPress={() => setSelectionModal({ title: "لغة النطق والنص الافتراضية", value: speechLanguage, options: ["العربية (الفصحى)", "العربية (اللهجة السعودية)", "English"], onSelect: setSpeechLanguage })} />
            </View>
          </Section>

          <Section title="المجسم الافتراضي" colors={colors}>
            <View style={[styles.card, styles.avatarCard, { backgroundColor: colors.card, borderColor: colors.line }]}>
              <View style={styles.avatarHeading}>
                <IconTile icon="person-outline" color="primary" colors={colors} />
                <View style={styles.rowCopy}>
                  <Text style={[styles.rowTitle, { color: colors.text }]}>مظهر وتخصيص المجسم</Text>
                  <Text style={[styles.rowDescription, { color: colors.muted }]}>اختيار الشخصية، الملابس، والإضاءة</Text>
                </View>
                <MaterialIcons name="tune" size={21} color={colors.outline} />
              </View>
              <View style={[styles.avatarPreview, { backgroundColor: colors.subtle }]}>
                <View style={styles.avatarPreviewCopy}>
                  <AvatarBadge name={avatarPreset} size={52} style={styles.avatarImage} />
                  <View style={styles.rowCopy}>
                    <Text style={[styles.avatarName, { color: colors.text }]}>{avatarPreset === "نور" ? "نور (المجسم الافتراضي)" : avatarPreset}</Text>
                    <Text style={[styles.avatarSide, { color: colors.blue }]}><Text>اليد المسيطرة: اليد </Text>{leftHanded ? "اليسرى" : "اليمنى"}</Text>
                  </View>
                </View>
                <Pressable style={styles.editButton} onPress={() => setActiveTab("avatar")}>
                  <Text style={styles.editButtonText}>تعديل</Text>
                </Pressable>
              </View>
              <View style={styles.handednessRow}>
                <View style={styles.rowCopy}>
                  <Text style={[styles.rowTitle, { color: colors.text }]}>اليد المسيطرة بالإشارة</Text>
                  <Text style={[styles.rowDescription, { color: colors.muted }]}>عكس اتجاه الحركة ليناسب مستخدم اليد اليسرى</Text>
                </View>
                <View style={[styles.segment, { backgroundColor: colors.subtle }]}>
                  <SegmentButton label="اليمنى" active={!leftHanded} colors={colors} onPress={() => setLeftHanded(false)} />
                  <SegmentButton label="اليسرى" active={leftHanded} colors={colors} onPress={() => setLeftHanded(true)} />
                </View>
              </View>
            </View>
          </Section>

          <Section title="الخصوصية وأمان البيانات" colors={colors}>
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.line }]}>
              {toggleRow({ icon: "shield", title: "المعالجة المحلية على الجهاز", description: "تحليل إطارات الكاميرا على الهاتف دون إرسال الفيديو للخوادم.", setting: "localProcessing" })}
              {toggleRow({ icon: "folder-special", title: "تخزين المحادثات محلياً", description: "حفظ سجل الترجمات على ذاكرة الهاتف مع تشفير كامل.", setting: "localStorage", color: "blue" })}
              {settingRow({
                icon: "camera-front",
                title: "إدارة أذونات الكاميرا والميكروفون",
                description: "التحكم في صلاحيات النظام في أي وقت",
                onPress: () => {
                  showLocalizedAlert(
                    interfaceLanguage,
                    "أذونات الجهاز",
                    "اختر الإعدادات لفتح صلاحيات التطبيق.",
                    [
                      { text: "إلغاء", style: "cancel" },
                      { text: "فتح الإعدادات", onPress: () => Linking.openSettings().catch(() => showLocalizedAlert(interfaceLanguage, "تعذّر فتح الإعدادات", "")) },
                    ],
                  );
                },
              })}
            </View>
          </Section>

          <Section title="المظهر وسهولة الوصول" colors={colors}>
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.line }]}>
              <View style={[styles.appearanceRow, { borderBottomColor: colors.line }]}>
                <View style={styles.rowStart}>
                  <IconTile icon={darkMode ? "dark-mode" : "light-mode"} colors={colors} />
                  <View style={styles.rowCopy}>
                    <Text style={[styles.rowTitle, { color: colors.text }]}>مظهر الواجهة</Text>
                    <Text style={[styles.rowDescription, { color: colors.muted }]}>فاتح / داكن لتوفير الطاقة والراحة البصرية</Text>
                  </View>
                </View>
                <View style={[styles.segment, { backgroundColor: colors.subtle }]}>
                  <SegmentButton label="فاتح" icon="light-mode" active={!darkMode} colors={colors} onPress={() => setDarkMode(false)} />
                  <SegmentButton label="داكن" icon="dark-mode" active={darkMode} colors={colors} onPress={() => setDarkMode(true)} />
                </View>
              </View>
              {toggleRow({ icon: "vibration", title: "ردود الفعل اللمسية والاهتزاز", description: "اهتزاز لطيف عند التعرف على إشارة يد جديدة.", setting: "haptics", color: "blue" })}
              {toggleRow({ icon: "contrast", title: "تباين فائق للنصوص الإرشادية", description: "زيادة وضوح الخطوط لسهولة القراءة السريعة.", setting: "highContrast" })}
            </View>
          </Section>

          <Pressable
            accessibilityRole="button"
            style={styles.logoutButton}
            onPress={() =>
              showLocalizedAlert(interfaceLanguage, "تسجيل الخروج؟", "سيتم إنهاء جلستك الحالية على هذا الجهاز.", [
                { text: "إلغاء", style: "cancel" },
                {
                  text: "تسجيل الخروج",
                  style: "destructive",
                  onPress: async () => {
                    await AsyncStorage.removeItem("hear-me-settings").catch(() => {});
                    setDarkMode(false);
                    setLeftHanded(false);
                    setPreferences(initialPreferences);
                    setInterfaceLanguage("العربية");
                    setSignLanguage("لغة الإشارة المغربية (LSM)");
                    setSpeechLanguage("العربية (الفصحى)");
                    setProfileName("مستخدم Hear Me");
                    setProfileEmail("user@hearme.app");
                    setActiveTab("translate");
                    showLocalizedAlert(interfaceLanguage, "تم تسجيل الخروج", "تمت إعادة إعدادات الجهاز إلى الوضع الافتراضي.");
                  },
                },
              ])
            }
          >
            <MaterialIcons name="logout" size={21} color="#ba1a1a" />
            <Text style={styles.logoutText}>تسجيل الخروج من الحساب</Text>
          </Pressable>

          <View style={styles.footer}>
            <View style={styles.footerVersion}>
              <MaterialIcons name="info-outline" size={16} color={colors.blue} />
              <Text style={[styles.footerText, { color: colors.muted }]}>تطبيق Hear Me - الإصدار 1.0.0</Text>
            </View>
            <Text style={[styles.footerDescription, { color: colors.muted }]}>
              مشروع تخرج مبتكر بكلية العلوم عين الشق (FSAC){"\n"}
              مكرّس لتمكين التواصل الحي ودعم مجتمع الصم وضعاف السمع
            </Text>
          </View>
          </ScrollView>
        )}

        <Modal
          transparent
          visible={profileModalOpen}
          animationType="fade"
          onRequestClose={() => setProfileModalOpen(false)}
        >
          <Pressable
            accessibilityLabel={translate("إغلاق تعديل الملف", interfaceLanguage)}
            onPress={() => setProfileModalOpen(false)}
            style={[styles.languageModalOverlay, { backgroundColor: "rgba(0,0,0,0.48)" }]}
          >
            <Pressable
              onPress={(event) => event.stopPropagation()}
              style={[styles.languageModalCard, { backgroundColor: colors.card, borderColor: colors.line }]}
            >
              <Text accessibilityRole="header" style={[styles.languageModalTitle, { color: colors.text }]}>تعديل الملف الشخصي</Text>
              <Text style={[styles.profileFieldLabel, { color: colors.muted }]}>الاسم</Text>
              <TextInput
                value={profileDraft.name}
                onChangeText={(name) => setProfileDraft((current) => ({ ...current, name }))}
                style={[styles.profileInput, { color: colors.text, backgroundColor: colors.subtle, borderColor: colors.line, textAlign: interfaceLanguage === "العربية" ? "right" : "left", writingDirection: interfaceLanguage === "العربية" ? "rtl" : "ltr" }]}
              />
              <Text style={[styles.profileFieldLabel, { color: colors.muted }]}>البريد الإلكتروني</Text>
              <TextInput
                value={profileDraft.email}
                onChangeText={(email) => setProfileDraft((current) => ({ ...current, email }))}
                keyboardType="email-address"
                autoCapitalize="none"
                style={[styles.profileInput, { color: colors.text, backgroundColor: colors.subtle, borderColor: colors.line, textAlign: "left", writingDirection: "ltr" }]}
              />
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  const name = profileDraft.name.trim();
                  const email = profileDraft.email.trim();
                  if (!name || !email.includes("@")) {
                    showLocalizedAlert(interfaceLanguage, "بيانات غير مكتملة", "أدخل اسماً وبريدًا إلكترونيًا صحيحًا.");
                    return;
                  }
                  setProfileName(name);
                  setProfileEmail(email);
                  setProfileModalOpen(false);
                }}
                style={[styles.translateAction, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.translateActionText}>حفظ التغييرات</Text>
              </Pressable>
              <Pressable onPress={() => setProfileModalOpen(false)} style={[styles.languageCloseButton, { backgroundColor: colors.subtle }]}>
                <Text style={{ color: colors.text, fontWeight: "700" }}>إلغاء</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>

        <Modal
          transparent
          visible={selectionModal !== null}
          animationType="fade"
          onRequestClose={() => setSelectionModal(null)}
        >
          <Pressable
            accessibilityLabel={translate("إغلاق الاختيار", interfaceLanguage)}
            onPress={() => setSelectionModal(null)}
            style={[styles.languageModalOverlay, { backgroundColor: "rgba(0,0,0,0.48)" }]}
          >
            <Pressable
              onPress={(event) => event.stopPropagation()}
              style={[styles.languageModalCard, { backgroundColor: colors.card, borderColor: colors.line }]}
            >
              {selectionModal ? (
                <>
                  <Text accessibilityRole="header" style={[styles.languageModalTitle, { color: colors.text }]}>{selectionModal.title}</Text>
                  {selectionModal.options.map((option) => {
                    const active = selectionModal.value === option;
                    return (
                      <Pressable
                        key={option}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: active }}
                        onPress={() => {
                          selectionModal.onSelect(option);
                          setSelectionModal(null);
                        }}
                        style={[styles.languageOption, { borderBottomColor: colors.line }]}
                      >
                        <Text style={{ color: active ? colors.primary : colors.text, fontWeight: active ? "700" : "400" }}>{option}</Text>
                        <MaterialIcons name={active ? "radio-button-checked" : "radio-button-unchecked"} size={21} color={active ? colors.blue : colors.outline} />
                      </Pressable>
                    );
                  })}
                  <Pressable onPress={() => setSelectionModal(null)} style={[styles.languageCloseButton, { backgroundColor: colors.subtle }]}>
                    <Text style={{ color: colors.text, fontWeight: "700" }}>إلغاء</Text>
                  </Pressable>
                </>
              ) : null}
            </Pressable>
          </Pressable>
        </Modal>

        <View style={[styles.bottomNav, { backgroundColor: colors.card, borderTopColor: colors.line }]}>
          <NavItem icon="translate" label="ترجمة" active={activeTab === "translate"} colors={colors} onPress={() => setActiveTab("translate")} />
          <NavItem icon="school" label="تعلّم" active={activeTab === "learn"} colors={colors} onPress={() => setActiveTab("learn")} />
          <NavItem icon="person-outline" label="المجسم" active={activeTab === "avatar"} colors={colors} onPress={() => setActiveTab("avatar")} />
          <NavItem icon="settings" label="الإعدادات" active={activeTab === "settings"} colors={colors} onPress={() => setActiveTab("settings")} />
        </View>
      </View>
    </SafeAreaView>
    </LanguageContext.Provider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <HearMeApp />
    </SafeAreaProvider>
  );
}

function AvatarScreen({ colors, preset, setPreset, leftHanded, setLeftHanded }) {
  const [lighting, setLighting] = useState("طبيعية");
  const presets = [
    { name: "نور", description: "المظهر الكلاسيكي" },
    { name: "رامي", description: "نبرة رسمية" },
    { name: "ليا", description: "نبرة ودودة" },
  ];

  return (
    <ScrollView
      style={styles.translatorScroll}
      contentContainerStyle={styles.learningContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.pageHeading}>
        <Text accessibilityRole="header" style={[styles.pageTitle, { color: colors.primary }]}>المجسم الافتراضي</Text>
        <Text style={[styles.pageSubtitle, { color: colors.muted }]}>اختر شخصية الإشارة واتجاهها والإضاءة المناسبة</Text>
      </View>

      <View style={[styles.avatarLargePreview, { backgroundColor: colors.subtle, borderColor: colors.line }]}>
        <AvatarBadge name={preset} size={112} style={styles.avatarLargeIcon} />
        <Text style={[styles.avatarLargeName, { color: colors.text }]}>{preset}</Text>
        <Text style={[styles.avatarLargeDescription, { color: colors.muted }]}>
          <Text>اليد المسيطرة: اليد </Text>
          <Text>{leftHanded ? "اليسرى" : "اليمنى"}</Text>
          <Text>{" · إضاءة "}</Text>
          <Text>{lighting}</Text>
        </Text>
      </View>

      <Text accessibilityRole="header" style={[styles.avatarSectionTitle, { color: colors.blue }]}>اختيار الشخصية</Text>
      <View style={styles.avatarPresetGrid}>
        {presets.map((item) => {
          const active = preset === item.name;
          return (
            <Pressable
              key={item.name}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setPreset(item.name)}
              style={[
                styles.avatarPresetCard,
                { backgroundColor: colors.card, borderColor: active ? colors.blue : colors.line },
              ]}
            >
              <AvatarBadge name={item.name} size={54} style={styles.avatarPresetIcon} />
              <Text style={[styles.avatarPresetName, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.avatarPresetDescription, { color: colors.muted }]}>{item.description}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.card, styles.avatarSettingsCard, { backgroundColor: colors.card, borderColor: colors.line }]}>
        <View style={styles.handednessRow}>
          <View style={styles.rowCopy}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>اليد المسيطرة</Text>
            <Text style={[styles.rowDescription, { color: colors.muted }]}>تحديد اتجاه حركة الإشارة</Text>
          </View>
          <View style={[styles.segment, { backgroundColor: colors.subtle }]}>
            <SegmentButton label="اليمنى" active={!leftHanded} colors={colors} onPress={() => setLeftHanded(false)} />
            <SegmentButton label="اليسرى" active={leftHanded} colors={colors} onPress={() => setLeftHanded(true)} />
          </View>
        </View>
        <View style={[styles.avatarLightingRow, { borderTopColor: colors.line }]}>
          <Text style={[styles.rowTitle, { color: colors.text }]}>الإضاءة</Text>
          <View style={[styles.segment, { backgroundColor: colors.subtle }]}>
            {["طبيعية", "ناعمة", "فاتحة"].map((option) => (
              <SegmentButton key={option} label={option} active={lighting === option} colors={colors} onPress={() => setLighting(option)} />
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function AvatarBadge({ name, size, style }) {
  const language = useContext(LanguageContext);
  const avatar = AVATAR_PRESETS[name] || AVATAR_PRESETS["نور"];
  return (
    <View
      accessibilityLabel={translate(name, language)}
      style={[
        styles.avatarBadge,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: avatar.color },
        style,
      ]}
    >
      <MaterialIcons name={avatar.icon} size={Math.round(size * 0.52)} color="#ffffff" />
    </View>
  );
}

const LEARNING_COURSES = [
  {
    id: "alphabet",
    icon: "sort-by-alpha",
    title: "الحروف الأساسية",
    description: "تعرف على حروف لغة الإشارة المغربية",
    duration: "25 دقيقة",
    level: "مبتدئ",
    units: [
      {
        id: "fingerspelling",
        title: "التعرّف على التهجئة بالأصابع",
        duration: "6 دقائق",
        lesson: "تهجّي الأصابع يساعد على تمثيل الأسماء والمصطلحات عند الحاجة. لا توجد في هذا الإصدار رسوم أو مقاطع موثقة لحركات الحروف المغربية.",
        practice: "اختر اسمك واكتبه حرفاً حرفاً. تدرّب مع شريك باستخدام مرجع موثوق لحركات LSM.",
        question: "متى يكون تهجّي الأصابع مفيداً؟",
        answers: ["لتهجئة اسم أو مصطلح عند الحاجة", "لاستبدال كل لغة الإشارة بالكلام", "للتخمين من شكل اليد"],
        correctAnswer: 0,
      },
      {
        id: "letter-order",
        title: "ترتيب الحروف العربية",
        duration: "8 دقائق",
        lesson: "قسّم كلمة قصيرة إلى حروفها. في الكتابة العربية يبدأ الترتيب من اليمين إلى اليسار؛ راجع الحروف قبل التدريب.",
        practice: "اكتب كلمة من ثلاثة أحرف ثم اقرأها ببطء. اتفق مع شريكك على مرجع LSM موثوق للأشكال.",
        question: "كيف ترتّب حروف كلمة عربية مكتوبة؟",
        answers: ["من اليسار إلى اليمين", "من اليمين إلى اليسار", "لا حاجة لترتيب الحروف"],
        correctAnswer: 1,
      },
      {
        id: "clear-practice",
        title: "مراجعة الوضوح",
        duration: "11 دقيقة",
        lesson: "راقب وضوح الحركة وسرعتها وموقع اليد. لا تعتبر المرآة بديلاً عن نموذج تعليمي موثوق.",
        practice: "تدرّب ببطء أمام المرآة. أعد المحاولة مع إضاءة جيدة، ثم اطلب ملاحظات من شخص يعرف LSM.",
        question: "ما أفضل طريقة لمراجعة حركة جديدة؟",
        answers: ["تسريع الحركة دون ملاحظة", "الاعتماد على صورة عشوائية", "ممارستها ببطء والتحقق من مصدر موثوق"],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: "greetings",
    icon: "waving-hand",
    title: "التحيات والتعارف",
    description: "السلام، شكراً، ومن فضلك",
    duration: "20 دقيقة",
    level: "مبتدئ",
    units: [
      {
        id: "start-respectfully",
        title: "ابدأ بتحية مناسبة",
        duration: "6 دقائق",
        lesson: "ابدأ بالانتباه والاحترام. اختر تحية مناسبة للسياق وتأكد أن الطرف الآخر مستعد للتواصل.",
        practice: "تدرّب على تقديم نفسك كتابةً، ثم اتفق مع شريكك على الإشارات الصحيحة من مرجع LSM موثوق.",
        question: "ما الخطوة المناسبة قبل بدء محادثة؟",
        answers: ["مقاطعة الشخص من بعيد", "لفت الانتباه باحترام والتأكد من الاستعداد", "افتراض أن الشخص فهمك"],
        correctAnswer: 1,
      },
      {
        id: "taking-turns",
        title: "تبادل الأدوار",
        duration: "7 دقائق",
        lesson: "امنح كل شخص وقتاً للنظر والفهم والرد. اجعل الرسالة قصيرة، وأعد صياغتها عند الحاجة.",
        practice: "جرّب حواراً قصيراً: رسالة واحدة، انتظار الرد، ثم سؤال للتأكد من الفهم.",
        question: "كيف تحافظ على وضوح الحوار؟",
        answers: ["تكرار الرسائل بسرعة", "تغيير الموضوع قبل الرد", "رسالة قصيرة مع وقت كافٍ للرد"],
        correctAnswer: 2,
      },
      {
        id: "phrase-review",
        title: "مراجعة عبارات التواصل",
        duration: "7 دقائق",
        lesson: "تعلّم معنى العبارة وسياق استخدامها. قد تختلف الإشارة بين المناطق والأشخاص.",
        practice: "اختر عبارة يومية واكتب معناها. راجع إشارتها مع مستخدم LSM أو مصدر موثوق.",
        question: "إذا لم تكن متأكداً من إشارة، ماذا تفعل؟",
        answers: ["تخترع إشارة وتقدمها كحقيقة", "تسأل وتتحقق من مصدر موثوق", "تتجاهل اختلاف السياق"],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: "daily",
    icon: "home",
    title: "مفردات الحياة اليومية",
    description: "المنزل، الطعام، والمواصلات",
    duration: "18 دقيقة",
    level: "مبتدئ",
    units: [
      {
        id: "accessible-communication",
        title: "التواصل في المواقف اليومية",
        duration: "6 دقائق",
        lesson: "خطط لرسالتك واستخدم كلمات واضحة. اطلب التوضيح عند الحاجة ولا تفترض أن الجميع يستخدم الإشارات نفسها.",
        practice: "اكتب موقفاً يومياً مثل طلب المساعدة. حضّر رسالة قصيرة وخطة بديلة للكتابة.",
        question: "ما الذي يساعد على تواصل شامل؟",
        answers: ["افتراض طريقة واحدة للجميع", "التحدث دون التأكد من الفهم", "سؤال الشخص عن الطريقة التي يفضلها"],
        correctAnswer: 2,
      },
      {
        id: "home-and-food",
        title: "المنزل والطعام",
        duration: "6 دقائق",
        lesson: "ابدأ بالأشياء التي تستخدمها كل يوم. تعلّم المفردة ومعناها، ثم تحقق من الإشارة المناسبة للسياق المغربي.",
        practice: "اختر خمسة أشياء حولك. اكتب أسماءها واسأل مستخدم LSM عن الإشارات الصحيحة لها.",
        question: "كيف تتحقق من مفردة منزلية جديدة؟",
        answers: ["تبحث عن مرجع مغربي موثوق", "تخمن الإشارة من شكل الشيء", "تفترض أن الإشارة عالمية"],
        correctAnswer: 0,
      },
      {
        id: "getting-around",
        title: "التنقّل وطلب المساعدة",
        duration: "6 دقائق",
        lesson: "في الأماكن العامة اجعل طلبك مباشراً، وأضف معلومة واحدة في كل مرة. استخدم الكتابة إذا كان ذلك أوضح للطرفين.",
        practice: "اكتب طلباً بسيطاً عن الاتجاهات أو المساعدة، ثم تدرّب على توضيحه خطوة بخطوة.",
        question: "ما الذي يجعل طلب المساعدة أوضح؟",
        answers: ["إضافة تفاصيل كثيرة دفعة واحدة", "رسالة قصيرة ومباشرة", "عدم ذكر ما تحتاجه"],
        correctAnswer: 1,
      },
    ],
  },
];

function LearnScreen({ colors }) {
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [activeUnitId, setActiveUnitId] = useState(null);
  const [completedUnits, setCompletedUnits] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("hear-me-learning-progress")
      .then((saved) => {
      if (!saved) return;
      const progress = JSON.parse(saved);
      if (Array.isArray(progress) && progress.every((unit) => typeof unit === "string")) {
        setCompletedUnits(progress);
      }
      })
      .catch((error) => console.warn("Could not load learning progress", error))
      .finally(() => setProgressLoaded(true));
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;
    AsyncStorage.setItem("hear-me-learning-progress", JSON.stringify(completedUnits))
      .catch((error) => console.warn("Could not save learning progress", error));
  }, [completedUnits, progressLoaded]);

  const selectedCourse = LEARNING_COURSES.find((course) => course.id === selectedCourseId);
  const activeUnit = selectedCourse?.units.find((unit) => unit.id === activeUnitId);
  const totalUnits = LEARNING_COURSES.reduce((total, course) => total + course.units.length, 0);
  const totalProgress = Math.round((completedUnits.length / totalUnits) * 100);
  const courseCompletedCount = LEARNING_COURSES.filter((course) =>
    course.units.every((unit) => completedUnits.includes(`${course.id}:${unit.id}`)),
  ).length;

  const openCourse = (course) => {
    const firstIncomplete = course.units.find((unit) => !completedUnits.includes(`${course.id}:${unit.id}`));
    setSelectedCourseId(course.id);
    setActiveUnitId((firstIncomplete || course.units[0]).id);
    setSelectedAnswer(null);
  };

  const completeUnit = () => {
    if (!selectedCourse || !activeUnit || selectedAnswer !== activeUnit.correctAnswer) return;
    const key = `${selectedCourse.id}:${activeUnit.id}`;
    if (!completedUnits.includes(key)) {
      setCompletedUnits((current) => [...current, key]);
    }

    const activeIndex = selectedCourse.units.findIndex((unit) => unit.id === activeUnit.id);
    const nextUnit = selectedCourse.units
      .slice(activeIndex + 1)
      .find((unit) => !completedUnits.includes(`${selectedCourse.id}:${unit.id}`));
    if (nextUnit) {
      setActiveUnitId(nextUnit.id);
      setSelectedAnswer(null);
    }
  };

  const courseProgress = (course) => {
    const completeCount = course.units.filter((unit) =>
      completedUnits.includes(`${course.id}:${unit.id}`),
    ).length;
    return Math.round((completeCount / course.units.length) * 100);
  };

  return (
    <ScrollView
      style={styles.translatorScroll}
      contentContainerStyle={styles.learningContent}
      showsVerticalScrollIndicator={false}
    >
      {selectedCourse && activeUnit ? (
        <>
          <Pressable
            accessibilityRole="button"
            onPress={() => setSelectedCourseId(null)}
            style={styles.courseBackButton}
          >
            <MaterialIcons name="arrow-forward" size={20} color={colors.blue} />
            <Text style={[styles.courseBackText, { color: colors.blue }]}>العودة للمسارات</Text>
          </Pressable>

          <View style={[styles.courseHero, { backgroundColor: colors.card, borderColor: colors.line }]}>
            <View style={[styles.courseHeroIcon, { backgroundColor: colors.primarySoft }]}>
              <MaterialIcons name={selectedCourse.icon} size={30} color={colors.primary} />
            </View>
            <View style={styles.courseHeroCopy}>
              <Text accessibilityRole="header" style={[styles.courseTitle, { color: colors.text }]}>{selectedCourse.title}</Text>
              <Text style={[styles.courseDescription, { color: colors.muted }]}>{selectedCourse.description}</Text>
              <View style={styles.courseMetaRow}>
                <Text style={[styles.courseMetaText, { color: colors.blue }]}>{selectedCourse.level}</Text>
                <Text style={[styles.courseMetaText, { color: colors.muted }]}> · {selectedCourse.duration}</Text>
              </View>
            </View>
          </View>

          <View style={[styles.courseProgressCard, { backgroundColor: colors.primarySoft }]}>
            <View style={styles.courseProgressCopy}>
              <Text style={[styles.courseProgressTitle, { color: colors.primary }]}>محتوى الدورة</Text>
              <Text style={[styles.courseProgressSubtitle, { color: colors.muted }]}>
                {selectedCourse.units.filter((unit) => completedUnits.includes(`${selectedCourse.id}:${unit.id}`)).length} / {selectedCourse.units.length} · {selectedCourse.units.length} <Text>وحدات</Text>
              </Text>
            </View>
            <Text style={[styles.courseProgressPercent, { color: colors.primary }]}>{courseProgress(selectedCourse)}%</Text>
            <View style={[styles.courseProgressTrack, { backgroundColor: colors.card }]}>
              <View style={[styles.courseProgressFill, { backgroundColor: colors.blue, width: `${courseProgress(selectedCourse)}%` }]} />
            </View>
          </View>

          {selectedCourse.id === "alphabet" ? (
            <View style={[styles.courseNotice, { backgroundColor: colors.subtle, borderColor: colors.line }]}>
              <MaterialIcons name="info-outline" size={20} color={colors.blue} />
              <View style={styles.courseNoticeCopy}>
                <Text style={[styles.courseNoticeTitle, { color: colors.text }]}>ملاحظة حول دقة الإشارات</Text>
                <Text style={[styles.courseNoticeText, { color: colors.muted }]}>
                  هذا محتوى تمهيدي للتعلّم والتدريب. أشكال الحروف تختلف بين لغات الإشارة؛ استخدم مرجعاً مغربياً موثوقاً قبل اعتماد أي حركة يد.
                </Text>
              </View>
            </View>
          ) : null}

          <Text accessibilityRole="header" style={[styles.courseSectionTitle, { color: colors.text }]}>الوحدات</Text>
          {selectedCourse.units.map((unit, index) => {
            const isActive = unit.id === activeUnit.id;
            const isComplete = completedUnits.includes(`${selectedCourse.id}:${unit.id}`);
            return (
              <Pressable
                key={unit.id}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                onPress={() => {
                  setActiveUnitId(unit.id);
                  setSelectedAnswer(null);
                }}
                style={[
                  styles.courseUnitRow,
                  {
                    backgroundColor: isActive ? colors.primarySoft : colors.card,
                    borderColor: isActive ? colors.blue : colors.line,
                  },
                ]}
              >
                <View style={[styles.courseUnitNumber, { backgroundColor: isComplete ? "#2e7d32" : colors.subtle }]}>
                  {isComplete ? (
                    <MaterialIcons name="check" size={17} color="#ffffff" />
                  ) : (
                    <Text style={[styles.courseUnitNumberText, { color: colors.primary }]}>{index + 1}</Text>
                  )}
                </View>
                <View style={styles.courseUnitCopy}>
                  <Text style={[styles.courseUnitTitle, { color: colors.text }]}>{unit.title}</Text>
                  <Text style={[styles.courseUnitDuration, { color: colors.muted }]}>{unit.duration}</Text>
                </View>
                <MaterialIcons name={isActive ? "keyboard-arrow-up" : "chevron-left"} size={22} color={colors.outline} />
              </Pressable>
            );
          })}

          <View style={[styles.courseLessonCard, { backgroundColor: colors.card, borderColor: colors.line }]}>
            <View style={styles.courseLessonEyebrowRow}>
              <Text style={[styles.courseLessonEyebrow, { color: colors.blue }]}>الوحدة الحالية</Text>
              <Text style={[styles.courseUnitDuration, { color: colors.muted }]}>{activeUnit.duration}</Text>
            </View>
            <Text style={[styles.courseLessonTitle, { color: colors.text }]}>{activeUnit.title}</Text>
            <Text style={[styles.courseLessonBody, { color: colors.muted }]}>{activeUnit.lesson}</Text>

            <View style={[styles.practiceCard, { backgroundColor: colors.subtle }]}>
              <View style={styles.practiceHeading}>
                <MaterialIcons name="edit-note" size={20} color={colors.blue} />
                <Text style={[styles.practiceTitle, { color: colors.text }]}>النشاط العملي</Text>
              </View>
              <Text style={[styles.courseLessonBody, { color: colors.muted }]}>{activeUnit.practice}</Text>
            </View>

            <Text style={[styles.quizTitle, { color: colors.text }]}>تحقق من فهمك</Text>
            <Text style={[styles.quizQuestion, { color: colors.text }]}>{activeUnit.question}</Text>
            {activeUnit.answers.map((answer, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = selectedAnswer !== null && index === activeUnit.correctAnswer;
              return (
                <Pressable
                  key={answer}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => setSelectedAnswer(index)}
                  style={[
                    styles.quizOption,
                    {
                      backgroundColor: isCorrect ? "#e8f5e9" : isSelected ? colors.primarySoft : colors.card,
                      borderColor: isCorrect ? "#4caf50" : isSelected ? colors.blue : colors.line,
                    },
                  ]}
                >
                  <View style={[styles.quizOptionMarker, { borderColor: isCorrect ? "#2e7d32" : colors.outline }]}>
                    {isSelected || isCorrect ? <View style={[styles.quizOptionDot, { backgroundColor: isCorrect ? "#2e7d32" : colors.blue }]} /> : null}
                  </View>
                  <Text style={[styles.quizOptionText, { color: colors.text }]}>{answer}</Text>
                </Pressable>
              );
            })}
            {selectedAnswer !== null ? (
              <Text style={[styles.quizFeedback, { color: selectedAnswer === activeUnit.correctAnswer ? "#2e7d32" : "#b3261e" }]}>
                {selectedAnswer === activeUnit.correctAnswer
                  ? "إجابة صحيحة، أحسنت!"
                  : "ليست الإجابة الصحيحة بعد. راجع الفكرة وحاول مرة أخرى."}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: selectedAnswer !== activeUnit.correctAnswer }}
              disabled={selectedAnswer !== activeUnit.correctAnswer}
              onPress={completeUnit}
              style={[
                styles.translateAction,
                { backgroundColor: colors.primary, opacity: selectedAnswer === activeUnit.correctAnswer ? 1 : 0.45 },
              ]}
            >
              <MaterialIcons name="check-circle" size={20} color="#ffffff" />
              <Text style={styles.translateActionText}>
                {completedUnits.includes(`${selectedCourse.id}:${activeUnit.id}`) ? "أكملت هذه الوحدة" : "أكمل الوحدة"}
              </Text>
            </Pressable>
          </View>
        </>
      ) : (
        <>
          <View style={styles.pageHeading}>
            <Text accessibilityRole="header" style={[styles.pageTitle, { color: colors.primary }]}>مركز التعلّم</Text>
            <Text style={[styles.pageSubtitle, { color: colors.muted }]}>تعلّم بخطوات واضحة</Text>
          </View>

          <View style={[styles.learningHero, { backgroundColor: colors.primary }]}>
            <View style={styles.learningHeroCopy}>
              <Text style={styles.learningEyebrow}>تقدّمك في المسارات</Text>
              <Text style={styles.learningHeroTitle}>{completedUnits.length} / {totalUnits} <Text>وحدات مكتملة</Text></Text>
              <Text style={styles.learningHeroText}>اختر مساراً، أكمل وحداته، وتابع تقدّمك هنا.</Text>
            </View>
            <View style={styles.learningProgressRing}>
              <Text style={styles.learningProgressValue}>{totalProgress}%</Text>
            </View>
          </View>

          <View style={styles.learningStats}>
            <View style={[styles.learningStat, { backgroundColor: colors.card, borderColor: colors.line }]}>
              <MaterialIcons name="task-alt" size={22} color={colors.blue} />
              <Text style={[styles.learningStatValue, { color: colors.text }]}>{completedUnits.length}</Text>
              <Text style={[styles.learningStatLabel, { color: colors.muted }]}>وحدات مكتملة</Text>
            </View>
            <View style={[styles.learningStat, { backgroundColor: colors.card, borderColor: colors.line }]}>
              <MaterialIcons name="school" size={22} color={colors.blue} />
              <Text style={[styles.learningStatValue, { color: colors.text }]}>{courseCompletedCount} / {LEARNING_COURSES.length}</Text>
              <Text style={[styles.learningStatLabel, { color: colors.muted }]}>دورات تعليمية</Text>
            </View>
          </View>

          <View style={styles.learningSectionHeading}>
            <Text accessibilityRole="header" style={[styles.sectionTitle, { color: colors.blue }]}>مسارات التعلّم</Text>
          </View>

          {LEARNING_COURSES.map((course) => {
            const progress = courseProgress(course);
            return (
              <Pressable
                key={course.id}
                accessibilityRole="button"
                accessibilityLabel={`${course.title}. ${course.description}`}
                onPress={() => openCourse(course)}
                style={({ pressed }) => [
                  styles.lessonCard,
                  { backgroundColor: colors.card, borderColor: colors.line, opacity: pressed ? 0.82 : 1 },
                ]}
              >
                <View style={[styles.lessonIcon, { backgroundColor: colors.primarySoft }]}>
                  <MaterialIcons name={course.icon} size={28} color={colors.primary} />
                </View>
                <View style={styles.lessonCopy}>
                  <View style={styles.lessonTitleRow}>
                    <Text style={[styles.lessonTitle, { color: colors.text }]}>{course.title}</Text>
                    {progress === 100 ? <MaterialIcons name="check-circle" size={20} color="#2e7d32" /> : null}
                  </View>
                  <Text style={[styles.lessonDescription, { color: colors.muted }]}>{course.description}</Text>
                  <View style={styles.lessonMeta}>
                    <MaterialIcons name="schedule" size={14} color={colors.muted} />
                    <Text style={[styles.lessonDuration, { color: colors.muted }]}>{course.duration} · {course.level}</Text>
                  </View>
                  <View style={[styles.lessonProgressTrack, { backgroundColor: colors.subtle }]}>
                    <View style={[styles.lessonProgressFill, { backgroundColor: colors.blue, width: `${progress}%` }]} />
                  </View>
                </View>
                <MaterialIcons name="chevron-left" size={22} color={colors.outline} />
              </Pressable>
            );
          })}

          <View style={[styles.dailyGoal, { backgroundColor: colors.primarySoft, borderColor: colors.line }]}>
            <View style={[styles.dailyGoalIcon, { backgroundColor: colors.card }]}>
              <MaterialIcons name="lightbulb-outline" size={24} color="#d69e2e" />
            </View>
            <View style={styles.lessonCopy}>
              <Text style={[styles.lessonTitle, { color: colors.text }]}>نصيحة للتعلّم</Text>
              <Text style={[styles.lessonDescription, { color: colors.muted }]}>تدرّب قليلاً كل يوم، وتحقّق من الإشارات من مصادر موثوقة.</Text>
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
}

function SignInputScreen({ colors }) {
  const interfaceLanguage = useContext(LanguageContext);
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraFacing, setCameraFacing] = useState("front");
  const [inputMode, setInputMode] = useState("camera");
  const [targetLanguage, setTargetLanguage] = useState(TARGET_LANGUAGES[1]);
  const [selectedPhraseId, setSelectedPhraseId] = useState(null);
  const [languagePickerOpen, setLanguagePickerOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const selectedPhrase = QUICK_PHRASES.find((phrase) => phrase.id === selectedPhraseId);

  const toggleCamera = async () => {
    if (cameraActive) {
      setCameraActive(false);
      setCameraError("");
      return;
    }

    try {
      const currentPermission = permission?.granted ? permission : await requestPermission();
      if (!currentPermission?.granted) {
        setCameraError("لم يتم منح إذن الكاميرا. يمكنك تغيير الإذن من إعدادات الجهاز.");
        return;
      }
      setCameraError("");
      setCameraActive(true);
    } catch (error) {
      console.error("Camera permission request failed", error);
      setCameraError("تعذّر تشغيل الكاميرا. تحقق من أذونات الجهاز وحاول مجدداً.");
    }
  };

  return (
    <ScrollView
      style={styles.translatorScroll}
      contentContainerStyle={styles.translatorContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.pageHeading}>
        <Text accessibilityRole="header" style={[styles.pageTitle, { color: colors.primary }]}>
          مترجم لغة الإشارة المغربية
        </Text>
        <Text style={[styles.pageSubtitle, { color: colors.muted }]}>
          أدخل الإشارة بالكاميرا أو اختر مقطعاً موثقاً، ثم اختر لغة النص.
        </Text>
      </View>

      <View style={[styles.signNotice, { backgroundColor: colors.primarySoft, borderColor: colors.line }]}>
        <MaterialIcons name="info-outline" size={21} color={colors.blue} />
        <Text style={[styles.signNoticeText, { color: colors.text }]}>
          التعرّف والترجمة متوقفان حالياً: لا يتوفر نموذج مدرّب على لغة الإشارة المغربية أو مقاطع قاموس موثّقة في هذا الإصدار.
        </Text>
      </View>

      <View style={[styles.card, styles.composerCard, { backgroundColor: colors.card, borderColor: colors.line }]}>
        <View style={[styles.inputModeSwitcher, { backgroundColor: colors.subtle }]}>
          {[
            { id: "camera", label: "الكاميرا", icon: "photo-camera" },
            { id: "dictionary", label: "قاموس الفيديو", icon: "video-library" },
          ].map((mode) => {
            const active = inputMode === mode.id;
            return (
              <Pressable
                key={mode.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => {
                  setInputMode(mode.id);
                  setCameraActive(false);
                  setCameraError("");
                }}
                style={[
                  styles.inputModeButton,
                  active && { backgroundColor: colors.card },
                ]}
              >
                <MaterialIcons name={mode.icon} size={18} color={active ? colors.primary : colors.muted} />
                <Text style={{ color: active ? colors.primary : colors.muted, fontSize: 12, fontWeight: "700" }}>
                  {mode.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {inputMode === "camera" ? (
          <>
            <View style={[styles.cameraFrame, { backgroundColor: colors.subtle }]}>
              {cameraActive && permission?.granted ? (
                <CameraView facing={cameraFacing} style={styles.cameraPreview} />
              ) : (
                <View style={styles.cameraPlaceholder}>
                  <View style={[styles.cameraPlaceholderIcon, { backgroundColor: colors.primarySoft }]}>
                    <MaterialIcons name="pan-tool" size={30} color={colors.primary} />
                  </View>
                  <Text style={[styles.cameraPlaceholderTitle, { color: colors.text }]}>
                    معاينة الإشارة
                  </Text>
                  <Text style={[styles.cameraPlaceholderText, { color: colors.muted }]}>
                    شغّل الكاميرا لوضع اليد داخل الإطار. تتم المعاينة على الجهاز فقط.
                  </Text>
                </View>
              )}
              {cameraActive ? (
                <View style={styles.cameraOverlay}>
                  <View style={styles.cameraFrameGuide} />
                  <Text style={styles.cameraOverlayText}>المعاينة فقط — لا يوجد نموذج تعرّف</Text>
                </View>
              ) : null}
            </View>

            <View style={styles.cameraControls}>
              <Pressable
                accessibilityRole="button"
                onPress={toggleCamera}
                style={[styles.translateAction, { backgroundColor: colors.primary }]}
              >
                <MaterialIcons name={cameraActive ? "videocam-off" : "videocam"} size={20} color="#ffffff" />
                <Text style={styles.translateActionText}>{cameraActive ? "إيقاف الكاميرا" : "تشغيل الكاميرا"}</Text>
              </Pressable>
              {cameraActive ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={translate("تبديل الكاميرا", interfaceLanguage)}
                  onPress={() => setCameraFacing((current) => current === "front" ? "back" : "front")}
                  style={[styles.flipCameraButton, { backgroundColor: colors.primarySoft }]}
                >
                  <MaterialIcons name="flip-camera-android" size={21} color={colors.primary} />
                </Pressable>
              ) : null}
            </View>
            {cameraError ? <Text accessibilityRole="alert" style={styles.translationError}>{cameraError}</Text> : null}
          </>
        ) : (
          <View style={[styles.emptyDictionary, { backgroundColor: colors.subtle, borderColor: colors.line }]}>
            <MaterialIcons name="video-library" size={30} color={colors.outline} />
            <Text style={[styles.cameraPlaceholderTitle, { color: colors.text }]}>لا توجد مقاطع إشارة بعد</Text>
            <Text style={[styles.cameraPlaceholderText, { color: colors.muted }]}>
              أضف مقاطع لغة إشارة مغربية موثّقة ومرخّصة لعرض العلامة وحركتها هنا.
            </Text>
          </View>
        )}
      </View>

      <View style={[styles.card, styles.composerCard, { backgroundColor: colors.card, borderColor: colors.line }]}>
        <Text style={[styles.translatorSectionTitle, { color: colors.text }]}>رموز تواصل سريعة</Text>
        <Text style={[styles.quickPhraseNote, { color: colors.muted }]}>
          اختر رمزاً لعرض رسالة جاهزة. هذه رموز تواصل وليست إشارات يدوية موثّقة من LSM.
        </Text>
        <View style={styles.quickPhraseGrid}>
          {QUICK_PHRASES.map((phrase) => {
            const selected = phrase.id === selectedPhraseId;
            return (
              <Pressable
                key={phrase.id}
                accessibilityRole="button"
                accessibilityLabel={`${phrase.label}: ${phrase.text[targetLanguage.id]}`}
                accessibilityState={{ selected }}
                onPress={() => {
                  setSelectedPhraseId(phrase.id);
                }}
                style={[
                  styles.quickPhraseButton,
                  { backgroundColor: selected ? colors.primarySoft : colors.subtle, borderColor: selected ? colors.blue : colors.line },
                ]}
              >
                <MaterialIcons name={phrase.icon} size={25} color={colors.blue} />
                <Text style={[styles.quickPhraseLabel, { color: colors.text }]}>{phrase.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.card, styles.composerCard, { backgroundColor: colors.card, borderColor: colors.line }]}>
        <Text style={[styles.translatorSectionTitle, { color: colors.text, marginBottom: 10 }]}>لغة النص الناتج</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`لغة النص الناتج: ${targetLanguage.label}`}
          onPress={() => setLanguagePickerOpen(true)}
          style={[styles.languagePickerButton, { backgroundColor: colors.subtle, borderColor: colors.line }]}
        >
          <MaterialIcons name="language" size={21} color={colors.blue} />
          <Text style={[styles.languagePickerLabel, { color: colors.text }]}>{targetLanguage.label}</Text>
          <MaterialIcons name="expand-more" size={22} color={colors.outline} />
        </Pressable>
        <View
          accessibilityLiveRegion="polite"
          style={[styles.phraseOutput, { backgroundColor: colors.subtle, borderColor: colors.line }]}
        >
          <Text style={[styles.phraseOutputLabel, { color: colors.muted }]}>النص الجاهز</Text>
          <Text
            style={[
              styles.phraseOutputText,
              { color: selectedPhrase ? colors.text : colors.muted, writingDirection: targetLanguage.id === "en" || targetLanguage.id === "fr" ? "ltr" : "rtl" },
            ]}
          >
            {selectedPhrase ? selectedPhrase.text[targetLanguage.id] : "اختر رمزاً لعرض الرسالة هنا"}
          </Text>
        </View>
        <View style={styles.outputActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: !selectedPhrase }}
            disabled={!selectedPhrase}
            onPress={async () => {
              if (!selectedPhrase) return;
              await Clipboard.setStringAsync(selectedPhrase.text[targetLanguage.id]);
              showLocalizedAlert(interfaceLanguage, "تم النسخ", "تم نسخ النص إلى الحافظة.");
            }}
            style={[styles.outputAction, { backgroundColor: colors.subtle, opacity: selectedPhrase ? 1 : 0.45 }]}
          >
            <MaterialIcons name="content-copy" size={19} color={colors.primary} />
            <Text style={{ color: colors.primary, fontSize: 12, fontWeight: "700" }}>نسخ</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: !selectedPhrase }}
            disabled={!selectedPhrase}
            onPress={() => {
              if (!selectedPhrase) return;
              const language = targetLanguage.id === "en" ? "en-US" : targetLanguage.id === "fr" ? "fr-FR" : "ar-MA";
              Speech.speak(selectedPhrase.text[targetLanguage.id], { language });
            }}
            style={[styles.outputAction, { backgroundColor: colors.primary, opacity: selectedPhrase ? 1 : 0.45 }]}
          >
            <MaterialIcons name="volume-up" size={19} color="#ffffff" />
            <Text style={{ color: "#ffffff", fontSize: 12, fontWeight: "700" }}>نطق</Text>
          </Pressable>
        </View>
      </View>

      <Modal
        transparent
        visible={languagePickerOpen}
        animationType="fade"
        onRequestClose={() => setLanguagePickerOpen(false)}
      >
        <Pressable
          accessibilityLabel={translate("إغلاق اختيار اللغة", interfaceLanguage)}
          onPress={() => setLanguagePickerOpen(false)}
          style={[styles.languageModalOverlay, { backgroundColor: "rgba(0,0,0,0.48)" }]}
        >
          <Pressable
            onPress={(event) => event.stopPropagation()}
            style={[styles.languageModalCard, { backgroundColor: colors.card, borderColor: colors.line }]}
          >
            <Text accessibilityRole="header" style={[styles.languageModalTitle, { color: colors.text }]}>
              لغة النص الناتج
            </Text>
            {TARGET_LANGUAGES.map((language) => {
              const active = targetLanguage.id === language.id;
              return (
                <Pressable
                  key={language.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  onPress={() => {
                    setTargetLanguage(language);
                    setLanguagePickerOpen(false);
                  }}
                  style={[styles.languageOption, { borderBottomColor: colors.line }]}
                >
                  <Text style={{ color: active ? colors.primary : colors.text, fontWeight: active ? "700" : "400" }}>
                    {language.label}
                  </Text>
                  <MaterialIcons
                    name={active ? "radio-button-checked" : "radio-button-unchecked"}
                    size={21}
                    color={active ? colors.blue : colors.outline}
                  />
                </Pressable>
              );
            })}
            <Pressable
              accessibilityRole="button"
              onPress={() => setLanguagePickerOpen(false)}
              style={[styles.languageCloseButton, { backgroundColor: colors.subtle }]}
            >
              <Text style={{ color: colors.text, fontWeight: "700" }}>إغلاق</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

function Section({ title, colors, children }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={[styles.sectionTitle, { color: colors.blue }]}>{title}</Text>
      {children}
    </View>
  );
}

function IconTile({ icon, color = "neutral", colors }) {
  const backgrounds = {
    neutral: colors.subtle,
    blue: "#d1e4ff",
    pale: colors.primarySoft,
    primary: colors.primary,
  };
  const foregrounds = {
    neutral: colors.primary,
    blue: "#003b67",
    pale: colors.primary,
    primary: "#ffffff",
  };
  return (
    <View style={[styles.iconTile, { backgroundColor: backgrounds[color] }]}>
      <MaterialIcons name={icon} size={22} color={foregrounds[color]} />
    </View>
  );
}

function Stat({ icon, value, label, colors }) {
  return (
    <View style={styles.stat}>
      <View style={[styles.statIcon, { backgroundColor: colors.card }]}>
        <MaterialIcons name={icon} size={20} color={colors.primary} />
      </View>
      <View style={styles.statCopy}>
        <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
        <Text numberOfLines={1} style={[styles.statLabel, { color: colors.muted }]}>{label}</Text>
      </View>
    </View>
  );
}

function PreferenceRow({ icon, title, description, value, colors, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${value}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.preferenceRow,
        { borderBottomColor: colors.line, backgroundColor: pressed ? colors.pressed : colors.card },
      ]}
    >
      <View style={styles.rowStart}>
        <IconTile icon={icon} color="blue" colors={colors} />
        <View style={styles.rowCopy}>
          <Text style={[styles.rowTitle, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.rowDescription, { color: colors.muted }]}>{description}</Text>
        </View>
      </View>
      <View style={styles.preferenceEnd}>
        <Text numberOfLines={1} style={[styles.valueChip, { backgroundColor: colors.subtle, color: colors.primary }]}>{value}</Text>
        <MaterialIcons name="chevron-left" size={22} color={colors.outline} />
      </View>
    </Pressable>
  );
}

function SegmentButton({ label, icon, active, colors, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.segmentButton, active && { backgroundColor: colors.card }]}
    >
      {icon ? <MaterialIcons name={icon} size={15} color={active ? colors.primary : colors.muted} /> : null}
      <Text style={[styles.segmentText, { color: active ? colors.primary : colors.muted }, active && styles.segmentTextActive]}>{label}</Text>
    </Pressable>
  );
}

function NavItem({ icon, label, active, colors, onPress }) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={styles.navItem}
    >
      <View style={[styles.navIconWrap, active && { backgroundColor: colors.primarySoft }]}>
        <MaterialIcons name={icon} size={24} color={active ? colors.primary : colors.muted} />
      </View>
      <Text style={[styles.navLabel, { color: active ? colors.primary : colors.muted }, active && styles.navLabelActive]}>{label}</Text>
    </Pressable>
  );
}

const lightColors = {
  background: "#f7f9fb",
  card: "#ffffff",
  subtle: "#f2f4f6",
  pressed: "#f7f9fc",
  text: "#191c1e",
  muted: "#676a78",
  outline: "#a6a9b5",
  line: "#e5e8ec",
  primary: "#000a3f",
  primarySoft: "#edf1ff",
  blue: "#0061a3",
  switchOff: "#dfe3e6",
};

const darkColors = {
  background: "#111827",
  card: "#182235",
  subtle: "#253146",
  pressed: "#202d40",
  text: "#f4f7fb",
  muted: "#bac2d1",
  outline: "#8792a4",
  line: "#303b4d",
  primary: "#dfe6ff",
  primarySoft: "#293654",
  blue: "#73baff",
  switchOff: "#475164",
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  app: { flex: 1 },
  header: {
    height: 70,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: { flexDirection: "row-reverse", alignItems: "center", gap: 11 },
  brandMark: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#000a3f",
    alignItems: "center",
    justifyContent: "center",
  },
  brandLogo: { width: 44, height: 44, borderRadius: 14 },
  brandName: { fontSize: 18, fontWeight: "800", textAlign: "right" },
  brandPage: { fontSize: 11, marginTop: 2, textAlign: "right" },
  headerActions: { flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  iconButton: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  headerAvatar: { width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: "#ffffff" },
  avatarBadge: { alignItems: "center", justifyContent: "center" },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 128 },
  pageHeading: { marginBottom: 18 },
  pageTitle: { fontSize: 30, lineHeight: 40, fontWeight: "800", textAlign: "right" },
  pageSubtitle: { marginTop: 2, fontSize: 13, lineHeight: 21, textAlign: "right" },
  card: {
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
    shadowColor: "#000a3f",
    shadowOpacity: 0.055,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 7 },
    elevation: 3,
  },
  profileCard: { padding: 16 },
  profileTop: { flexDirection: "row-reverse", alignItems: "center", gap: 14 },
  profileImageWrap: { position: "relative" },
  profileImage: { width: 72, height: 72, borderRadius: 36 },
  verified: {
    position: "absolute",
    left: -2,
    bottom: 0,
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ffffff",
    backgroundColor: "#4da8ff",
    alignItems: "center",
    justifyContent: "center",
  },
  profileCopy: { flex: 1, minWidth: 0 },
  nameAndBadge: { flexDirection: "row-reverse", alignItems: "center", flexWrap: "wrap", gap: 7 },
  profileName: { fontSize: 20, fontWeight: "800", flexShrink: 1 },
  statusBadge: { overflow: "hidden", borderRadius: 12, backgroundColor: "#d1e4ff", color: "#00497d", paddingHorizontal: 9, paddingVertical: 3, fontSize: 10, fontWeight: "800" },
  email: { fontSize: 12, textAlign: "right", marginTop: 3 },
  levelRow: { flexDirection: "row-reverse", alignItems: "center", gap: 4, marginTop: 4 },
  levelText: { fontSize: 12, flexShrink: 1 },
  stats: { flexDirection: "row-reverse", gap: 10, borderRadius: 14, padding: 10, marginTop: 16 },
  stat: { flex: 1, flexDirection: "row-reverse", alignItems: "center", gap: 9 },
  statIcon: { width: 40, height: 40, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  statCopy: { flex: 1, minWidth: 0 },
  statValue: { fontSize: 16, fontWeight: "800", textAlign: "right" },
  statLabel: { fontSize: 11, textAlign: "right" },
  section: { marginTop: 23 },
  sectionTitle: { marginHorizontal: 4, marginBottom: 10, fontSize: 14, fontWeight: "800", textAlign: "right" },
  settingRow: {
    minHeight: 82,
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  rowStart: { flex: 1, minWidth: 0, flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  iconTile: { width: 46, height: 46, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  rowCopy: { flex: 1, minWidth: 0 },
  rowTitle: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  rowDescription: { marginTop: 3, fontSize: 12, lineHeight: 19, textAlign: "right" },
  preferenceRow: {
    minHeight: 84,
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  preferenceEnd: { flexDirection: "row-reverse", alignItems: "center", gap: 3, maxWidth: "42%" },
  valueChip: { maxWidth: 145, overflow: "hidden", borderRadius: 8, paddingHorizontal: 9, paddingVertical: 6, fontSize: 10, fontWeight: "700" },
  avatarCard: { padding: 16 },
  avatarHeading: { minHeight: 54, flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  avatarPreview: { marginTop: 12, padding: 10, borderRadius: 14, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", gap: 8 },
  avatarPreviewCopy: { flex: 1, minWidth: 0, flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  avatarImage: { width: 52, height: 52, borderRadius: 12 },
  avatarName: { fontSize: 13, fontWeight: "700", textAlign: "right" },
  avatarSide: { marginTop: 3, fontSize: 11, textAlign: "right" },
  editButton: { minHeight: 40, borderRadius: 10, backgroundColor: "#000a3f", paddingHorizontal: 14, alignItems: "center", justifyContent: "center" },
  editButtonText: { color: "#ffffff", fontSize: 12, fontWeight: "700" },
  handednessRow: { marginTop: 16, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", gap: 10 },
  segment: { flexDirection: "row-reverse", alignItems: "center", borderRadius: 11, padding: 4, gap: 3 },
  segmentButton: { minHeight: 38, borderRadius: 8, paddingHorizontal: 10, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 4 },
  segmentText: { fontSize: 11, fontWeight: "600" },
  segmentTextActive: { fontWeight: "800" },
  toggleRow: {
    minHeight: 88,
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
  },
  appearanceRow: {
    minHeight: 88,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 7,
  },
  logoutButton: { minHeight: 58, marginTop: 22, borderRadius: 15, backgroundColor: "#fff0ee", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  logoutText: { color: "#ba1a1a", fontSize: 15, fontWeight: "700" },
  footer: { paddingTop: 20, paddingBottom: 8, alignItems: "center" },
  footerVersion: { flexDirection: "row-reverse", alignItems: "center", gap: 4 },
  footerText: { fontSize: 11 },
  footerDescription: { marginTop: 8, fontSize: 11, lineHeight: 19, textAlign: "center" },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: 74,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 7,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-around",
  },
  navItem: { flex: 1, minHeight: 52, alignItems: "center", justifyContent: "center", gap: 2 },
  navIconWrap: { width: 46, height: 34, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  navLabel: { fontSize: 11 },
  navLabelActive: { fontWeight: "800" },
  translatorScroll: { flex: 1 },
  translatorContent: { width: "100%", maxWidth: 760, alignSelf: "center", paddingHorizontal: 20, paddingTop: 22, paddingBottom: 112 },
  learningContent: { width: "100%", maxWidth: 760, alignSelf: "center", paddingHorizontal: 20, paddingTop: 22, paddingBottom: 112 },
  courseBackButton: { minHeight: 40, marginBottom: 10, flexDirection: "row-reverse", alignItems: "center", gap: 5 },
  courseBackText: { fontSize: 13, fontWeight: "700" },
  courseHero: { minHeight: 126, borderWidth: 1, borderRadius: 19, padding: 15, flexDirection: "row-reverse", alignItems: "flex-start", gap: 12 },
  courseHeroIcon: { width: 56, height: 56, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  courseHeroCopy: { flex: 1, minWidth: 0 },
  courseTitle: { fontSize: 18, fontWeight: "800", textAlign: "right" },
  courseDescription: { marginTop: 4, fontSize: 11, lineHeight: 18, textAlign: "right" },
  courseMetaRow: { marginTop: 7, flexDirection: "row-reverse", alignItems: "center" },
  courseMetaText: { fontSize: 10, fontWeight: "700" },
  courseProgressCard: { marginTop: 12, padding: 13, borderRadius: 15, flexDirection: "row-reverse", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" },
  courseProgressCopy: { flex: 1 },
  courseProgressTitle: { fontSize: 13, fontWeight: "800", textAlign: "right" },
  courseProgressSubtitle: { marginTop: 2, fontSize: 10, textAlign: "right" },
  courseProgressPercent: { fontSize: 15, fontWeight: "800" },
  courseProgressTrack: { width: "100%", height: 6, marginTop: 10, borderRadius: 4, overflow: "hidden" },
  courseProgressFill: { height: "100%", borderRadius: 4, alignSelf: "flex-end" },
  courseNotice: { marginTop: 12, borderWidth: 1, borderRadius: 14, padding: 12, flexDirection: "row-reverse", alignItems: "flex-start", gap: 8 },
  courseNoticeCopy: { flex: 1 },
  courseNoticeTitle: { fontSize: 12, fontWeight: "800", textAlign: "right" },
  courseNoticeText: { marginTop: 3, fontSize: 11, lineHeight: 18, textAlign: "right" },
  courseSectionTitle: { marginTop: 20, marginBottom: 8, fontSize: 15, fontWeight: "800", textAlign: "right" },
  courseUnitRow: { minHeight: 68, marginBottom: 8, borderWidth: 1, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 9, flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  courseUnitNumber: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  courseUnitNumberText: { fontSize: 12, fontWeight: "800" },
  courseUnitCopy: { flex: 1, minWidth: 0 },
  courseUnitTitle: { fontSize: 12, fontWeight: "700", textAlign: "right" },
  courseUnitDuration: { marginTop: 2, fontSize: 10, textAlign: "right" },
  courseLessonCard: { marginTop: 8, marginBottom: 14, borderWidth: 1, borderRadius: 18, padding: 15 },
  courseLessonEyebrowRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  courseLessonEyebrow: { fontSize: 11, fontWeight: "800" },
  courseLessonTitle: { marginTop: 7, fontSize: 18, lineHeight: 27, fontWeight: "800", textAlign: "right" },
  courseLessonBody: { marginTop: 7, fontSize: 12, lineHeight: 21, textAlign: "right" },
  practiceCard: { marginTop: 14, borderRadius: 14, padding: 12 },
  practiceHeading: { flexDirection: "row-reverse", alignItems: "center", gap: 6 },
  practiceTitle: { fontSize: 13, fontWeight: "800" },
  quizTitle: { marginTop: 18, fontSize: 14, fontWeight: "800", textAlign: "right" },
  quizQuestion: { marginTop: 5, fontSize: 12, lineHeight: 20, fontWeight: "700", textAlign: "right" },
  quizOption: { minHeight: 48, marginTop: 8, borderWidth: 1, borderRadius: 12, padding: 10, flexDirection: "row-reverse", alignItems: "center", gap: 9 },
  quizOptionMarker: { width: 19, height: 19, borderWidth: 1.5, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  quizOptionDot: { width: 9, height: 9, borderRadius: 5 },
  quizOptionText: { flex: 1, fontSize: 11, lineHeight: 18, textAlign: "right" },
  quizFeedback: { marginTop: 8, fontSize: 11, fontWeight: "700", textAlign: "right" },
  learningHero: { minHeight: 118, borderRadius: 20, padding: 18, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  learningHeroCopy: { flex: 1, paddingRight: 2 },
  learningEyebrow: { color: "#b9c5ff", fontSize: 11, fontWeight: "700", textAlign: "right" },
  learningHeroTitle: { marginTop: 4, color: "#ffffff", fontSize: 17, fontWeight: "800", textAlign: "right" },
  learningHeroText: { marginTop: 5, color: "#dbe2ff", fontSize: 11, textAlign: "right" },
  learningProgressRing: { width: 72, height: 72, borderRadius: 36, borderWidth: 7, borderColor: "#8798ff", alignItems: "center", justifyContent: "center" },
  learningProgressValue: { color: "#ffffff", fontSize: 15, fontWeight: "800" },
  learningStats: { marginTop: 12, flexDirection: "row-reverse", gap: 10 },
  learningStat: { flex: 1, minHeight: 92, borderWidth: StyleSheet.hairlineWidth, borderRadius: 16, alignItems: "center", justifyContent: "center", padding: 8 },
  learningStatValue: { marginTop: 3, fontSize: 15, fontWeight: "800" },
  learningStatLabel: { marginTop: 2, fontSize: 10 },
  learningSectionHeading: { marginTop: 20, marginBottom: 8, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  learningLevel: { fontSize: 11, fontWeight: "700" },
  lessonCard: { minHeight: 126, marginBottom: 10, borderWidth: StyleSheet.hairlineWidth, borderRadius: 17, padding: 12, flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  lessonIcon: { width: 58, height: 58, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  lessonCopy: { flex: 1, minWidth: 0 },
  lessonTitleRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", gap: 6 },
  lessonTitle: { flex: 1, fontSize: 14, fontWeight: "800", textAlign: "right" },
  lessonDescription: { marginTop: 3, fontSize: 11, lineHeight: 18, textAlign: "right" },
  lessonMeta: { marginTop: 5, flexDirection: "row-reverse", alignItems: "center", gap: 4 },
  lessonDuration: { fontSize: 10 },
  lessonProgressTrack: { height: 5, marginTop: 8, borderRadius: 3, overflow: "hidden" },
  lessonProgressFill: { height: "100%", borderRadius: 3, alignSelf: "flex-end" },
  dailyGoal: { minHeight: 82, marginTop: 8, borderWidth: 1, borderRadius: 16, padding: 12, flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  dailyGoalIcon: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  dailyGoalProgress: { fontSize: 13, fontWeight: "800" },
  lessonModalIcon: { width: 70, height: 70, borderRadius: 22, alignSelf: "center", alignItems: "center", justifyContent: "center", marginBottom: 8 },
  lessonModalText: { marginVertical: 8, fontSize: 12, lineHeight: 20, textAlign: "center" },
  profileFieldLabel: { marginTop: 8, marginBottom: 5, fontSize: 12, textAlign: "right" },
  profileInput: { height: 48, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, textAlign: "right" },
  outputActions: { marginTop: 12, flexDirection: "row-reverse", gap: 8 },
  outputAction: { flex: 1, height: 46, borderRadius: 12, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 6 },
  avatarLargePreview: { height: 220, borderWidth: StyleSheet.hairlineWidth, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  avatarLargeIcon: { width: 112, height: 112, borderRadius: 56 },
  avatarLargeName: { marginTop: 10, fontSize: 18, fontWeight: "800" },
  avatarLargeDescription: { marginTop: 4, fontSize: 11 },
  avatarSectionTitle: { marginTop: 18, marginBottom: 8, fontSize: 14, fontWeight: "800", textAlign: "right" },
  avatarPresetGrid: { flexDirection: "row-reverse", gap: 8 },
  avatarPresetCard: { flex: 1, minHeight: 126, borderWidth: 1, borderRadius: 16, alignItems: "center", justifyContent: "center", padding: 8 },
  avatarPresetIcon: { width: 54, height: 54, borderRadius: 18 },
  avatarPresetName: { marginTop: 7, fontSize: 13, fontWeight: "800" },
  avatarPresetDescription: { marginTop: 2, fontSize: 9, textAlign: "center" },
  avatarSettingsCard: { marginTop: 14, padding: 14 },
  avatarLightingRow: { marginTop: 12, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", gap: 8 },
  signNotice: { borderWidth: 1, borderRadius: 14, padding: 12, marginBottom: 14, flexDirection: "row-reverse", alignItems: "flex-start", gap: 8 },
  signNoticeText: { flex: 1, fontSize: 12, lineHeight: 20, textAlign: "right" },
  composerCard: { padding: 15, marginBottom: 14 },
  inputModeSwitcher: { flexDirection: "row-reverse", borderRadius: 12, padding: 4, marginBottom: 12, gap: 4 },
  inputModeButton: { flex: 1, minHeight: 42, borderRadius: 9, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 6 },
  cameraFrame: { height: 255, borderRadius: 14, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  cameraPreview: { width: "100%", height: "100%" },
  cameraPlaceholder: { alignItems: "center", justifyContent: "center", paddingHorizontal: 22 },
  cameraPlaceholderIcon: { width: 58, height: 58, borderRadius: 20, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  cameraPlaceholderTitle: { marginTop: 8, fontSize: 14, fontWeight: "800", textAlign: "center" },
  cameraPlaceholderText: { marginTop: 4, maxWidth: 300, fontSize: 11, lineHeight: 18, textAlign: "center" },
  cameraOverlay: { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center" },
  cameraFrameGuide: { width: 160, height: 170, borderWidth: 2, borderColor: "rgba(255,255,255,0.86)", borderRadius: 18 },
  cameraOverlayText: { position: "absolute", bottom: 10, borderRadius: 12, overflow: "hidden", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: "rgba(0,0,0,0.58)", color: "#ffffff", fontSize: 10 },
  cameraControls: { flexDirection: "row-reverse", alignItems: "center", gap: 8 },
  flipCameraButton: { width: 49, height: 49, marginTop: 13, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  emptyDictionary: { minHeight: 210, borderWidth: 1, borderStyle: "dashed", borderRadius: 14, alignItems: "center", justifyContent: "center", padding: 22 },
  quickPhraseNote: { marginTop: 5, marginBottom: 12, fontSize: 11, lineHeight: 18, textAlign: "right" },
  quickPhraseGrid: { flexDirection: "row-reverse", flexWrap: "wrap", justifyContent: "space-between", gap: 8 },
  quickPhraseButton: { width: "48%", minHeight: 82, borderWidth: 1, borderRadius: 14, padding: 10, alignItems: "center", justifyContent: "center", gap: 5 },
  quickPhraseLabel: { fontSize: 12, fontWeight: "700", textAlign: "center" },
  phraseOutput: { marginTop: 12, borderWidth: 1, borderRadius: 12, padding: 12 },
  phraseOutputLabel: { fontSize: 11, textAlign: "right" },
  phraseOutputText: { marginTop: 4, minHeight: 28, fontSize: 18, fontWeight: "700", textAlign: "center" },
  modelStatus: { marginTop: 12, borderRadius: 12, padding: 11, flexDirection: "row-reverse", alignItems: "flex-start", gap: 8 },
  disabledControl: { opacity: 0.4 },
  languagePickerButton: { minHeight: 50, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, flexDirection: "row-reverse", alignItems: "center", gap: 9 },
  languagePickerLabel: { flex: 1, fontSize: 14, fontWeight: "700", textAlign: "right" },
  consentText: { flex: 1, fontSize: 11, lineHeight: 18, textAlign: "right" },
  translateAction: { minHeight: 50, marginTop: 13, borderRadius: 13, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 8 },
  translateActionText: { color: "#ffffff", fontSize: 14, fontWeight: "800" },
  translationError: { marginTop: 9, color: "#ba1a1a", fontSize: 12, lineHeight: 19, textAlign: "right" },
  languageModalOverlay: { flex: 1, justifyContent: "center", padding: 20 },
  languageModalCard: { width: "100%", maxWidth: 420, alignSelf: "center", borderWidth: 1, borderRadius: 20, padding: 17 },
  languageModalTitle: { fontSize: 18, fontWeight: "800", textAlign: "right", marginBottom: 8 },
  languageOption: { minHeight: 52, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  languageCloseButton: { minHeight: 44, marginTop: 12, borderRadius: 10, alignItems: "center", justifyContent: "center" },
});
