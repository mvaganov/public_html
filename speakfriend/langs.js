// this file contains code related to language enumeration
// If you modify this array, also update default language / dialect below.
var langs =
[['Afrikaans',       ['af-ZA']],
 ['Arabic (العربية)',['ar-IL', 'Israel (إسرائيل)'],
                     ['ar-JO', 'Jordan (الأردن)'],
                     ['ar-AE', 'United Arab Emirates (الإمارات)'],
                     ['ar-BH', 'Bahrain (البحرين)'],
                     ['ar-DZ', 'Algeria (الجزائر)'],
                     ['ar-SA', 'Saudi Arabia (السعودية)'],
                     ['ar-IQ', 'Iraq (العراق)'],
                     ['ar-KW', 'Kuwait (الكويت)'],
                     ['ar-MA', 'Morocco (المغرب)'],
                     ['ar-TN', 'Tunisia (تونس)'],
                     ['ar-OM', 'Oman (عُمان)'],
                     ['ar-PS', 'State of Palestine (فلسطين)'],
                     ['ar-QA', 'Qatar (قطر)'],
                     ['ar-LB', 'Lebanon (لبنان)'],
                     ['ar-EG', 'Egypt (مصر)']],
 ['Amharic (አማርኛ)',           ['am-ET', 'Ethiopia']],
 ['Azerbaijani (Azərbaycanca)',['az-AZ', 'Azerbaijan']],
 ['Bengali (বাংলা)',            ['bn-BD', 'Bangladesh (বাংলাদেশ)'],
                     ['bn-IN', 'India (ভারত)']],
 ['Bahasa Indonesia',['id-ID']],
 ['Bahasa Melayu',   ['ms-MY']],
 ['Catalan (Català)',['ca-ES', 'Spain (Espanya)']],
 ['Czech (Čeština)', ['cs-CZ', 'Czech Republic (Česká republika)']],
 ['Dansk',           ['da-DK']],
 ['German (Deutsch)', ['de-DE']],
 ['English',         ['en-US', 'United States'],
                     ['en-AU', 'Australia'],
                     ['en-CA', 'Canada'],
                     ['en-IE', 'Ireland'],
                     ['en-IN', 'India'],
                     ['en-KE', 'Kenya'],
                     ['en-TZ', 'Tanzania'],
                     ['en-GH', 'Ghana'],
                     ['en-NZ', 'New Zealand'],
                     ['en-NG', 'Nigeria'],
                     ['en-ZA', 'South Africa'],
                     ['en-PH', 'Philippines'],
                     ['en-GB', 'United Kingdom']],
 ['Spanish (Español)',['es-ES', 'España'],
                     ['es-AR', 'Argentina'],
                     ['es-BO', 'Bolivia'],
                     ['es-CL', 'Chile'],
                     ['es-CO', 'Colombia'],
                     ['es-CR', 'Costa Rica'],
                     ['es-EC', 'Ecuador'],
                     ['es-SV', 'El Salvador'],
                     ['es-US', 'Estados Unidos'],
                     ['es-GT', 'Guatemala'],
                     ['es-HN', 'Honduras'],
                     ['es-MX', 'México'],
                     ['es-NI', 'Nicaragua'],
                     ['es-PA', 'Panamá'],
                     ['es-PY', 'Paraguay'],
                     ['es-PE', 'Perú'],
                     ['es-PR', 'Puerto Rico'],
                     ['es-DO', 'República Dominicana'],
                     ['es-UY', 'Uruguay'],
                     ['es-VE', 'Venezuela']],
 ['Euskara',         ['eu-ES']],
 ['Filipino',        ['fil-PH']],
 ['French (Français)',['fr-FR', 'France'],
                     ['fr-CA', 'Canada']],
 ['Basa Jawa',       ['jv-ID']],
 ['Galego',          ['gl-ES']],
 ['Gujarati (ગુજરાતી)',['gu-IN', 'India']],
 ['Hebrew (עברית)',  ['he-IL', 'Israel (ישראל)']],
 ['Hrvatski',        ['hr-HR']],
 ['IsiZulu',         ['zu-ZA']],
 ['Íslenska',        ['is-IS']],
 ['Italian (Italiano)',['it-IT', 'Italia'],
                     ['it-CH', 'Svizzera']],
 ['Kannada (ಕನ್ನಡ)',   ['kn-IN', 'India']],
 ['Khmer (ភាសាខ្មែរ)',  ['km-KH', 'Cambodia']],
 ['Latvian (Latviešu)', ['lv-LV', 'Latvia']],
 ['Lithuanian (Lietuvių)',        ['lt-LT', 'Lithuania']],
 ['Malayalam (മലയാളം)',          ['ml-IN', 'India']],
 ['Marathi (मराठी)',   ['mr-IN', 'India']],
 ['Magyar',          ['hu-HU']],
 ['Lao (ລາວ)',              ['lo-LA', 'Laos']],
 ['Nederlands',      ['nl-NL']],
 ['Nepali (नेपाली भाषा)', ['ne-NP', 'Nepal']],
 ['Norsk bokmål',    ['nb-NO']],
 ['Polish (Polski)', ['pl-PL', 'Poland']],
 ['Portuguese (Português)',       ['pt-BR', 'Brasil'],
                     ['pt-PT', 'Portugal']],
 ['Romanian (Română)',['ro-RO', 'Romania']],
 ['Sinhala (සිංහල)',['si-LK', 'Sri Lanka']],
 ['Slovenian (Slovenščina)', ['sl-SI', 'Slovenia']],
 ['Basa Sunda',      ['su-ID']],
 ['Slovak (Slovenčina)', ['sk-SK', 'Slovakia']],
 ['Suomi',           ['fi-FI']],
 ['Svenska',         ['sv-SE']],
 ['Kiswahili',       ['sw-TZ', 'Tanzania'],
                     ['sw-KE', 'Kenya']],
 ['Georgian (ქართული)',['ka-GE', 'Georgia']],
 ['Armenian  (Հայերեն)',['hy-AM', 'Armenia']],
 ['Tamil (தமிழ்)',    ['ta-IN', 'India (இந்தியா)'],
                     ['ta-SG', 'Singapore (சிங்கப்பூர்)'],
                     ['ta-LK', 'Sri Lanka (இலங்கை)'],
                     ['ta-MY', 'Malaysia (மலேசியா)']],
 ['Telugu (తెలుగు)',  ['te-IN', 'India']],
 ['Vietnamese (Tiếng Việt)', ['vi-VN', 'Vietnam']],
 ['Turkish (Türkçe)',          ['tr-TR', 'Turkey']],
 ['Urdu (اُردُو)',            ['ur-PK', 'Pakistan (پاکستان)'],
                     ['ur-IN', 'India (بھارت)']],
 ['Greek (Ελληνικά)', ['el-GR', 'Greece']],
 ['Bulgarian (български)', ['bg-BG', 'Bulgaria']],
 ['Russian (Pусский)', ['ru-RU', 'Russia']],
 ['Serbian (Српски)',  ['sr-RS', 'Serbia']],
 ['Ukrainian (Українська)',        ['uk-UA', 'Ukraine']],
 ['Korean (한국어)',   ['ko-KR', 'South Korea']],
 ['Chinese (中文)',  ['cmn-Hans-CN', 'Chinese, Mandarin (Simplified, China) 普通话 (中国大陆)'],
                     ['cmn-Hans-HK', 'Chinese, Mandarin (Simplified, Hong Kong) 普通话 (香港)'],
                     ['cmn-Hant-TW', 'Chinese, Mandarin (Traditional, Taiwan) 中文 (台灣)'],
                     ['yue-Hant-HK', 'Chinese, Cantonese (Traditional, Hong Kong) 粵語 (香港)']],
 ['Japanese (日本語)', ['ja-JP', 'Japan']],
 ['Hindi (हिन्दी)',     ['hi-IN', 'India']],
 ['Thai (ภาษาไทย)',         ['th-TH', 'Thailand']]];

var talk_to_listen_conversion = {
	"zh": {
		"cn":'cmn-Hans-CN',
		"hk":'cmn-Hans-HK',
		"tw":'cmn-Hant-TW'
	},
	"yue": {
		"hk":'yue-Hant-HK'
	}
};

var database_talk = {};
var database_listen = {};
var database_listoflangs = [];
var database_langcodes = {};

function debug_PrintDatabase(db) {
	var output = "";
	for(var lang in db) {
		output += lang+"\n";
		var dialects = db[lang];
		for(var dialect in dialects) {
			output += "  "+dialect+"\n";
			var voices = dialects[dialect];
			for(var i = 0; i < voices.length; ++i) {
				if(voices[i].name) {
					output += "    "+voices[i].name+
					(voices[i].localService?"":"*")+"\n";
				} else {
					output += "    "+voices[i]+"\n";
				}
			}
		}
	}
	return output;
}

function addToDatabase(db, v, mainCode, regionCode) {
	var language = db[mainCode];
	if(!language) {
		language = {};
		db[mainCode] = language;
	}
	var region = language[regionCode];
	if(!region) {
		region = [];
		language[regionCode] = region;
	}
	region.push(v);
}

function breakApartLangCode(code) {
	var endOfMainCode = code.indexOf('-');
	var mainCode = code;
	if(endOfMainCode > 0) { mainCode = code.substring(0, endOfMainCode); }
	mainCode = mainCode.toLowerCase();
	var regionCode = code.substring(endOfMainCode+1, code.length);
	regionCode = regionCode.toLowerCase();
	return [mainCode, regionCode];
}

function populateVoiceList() {
	if(typeof speechSynthesis === 'undefined') { return; }
	voices = speechSynthesis.getVoices();
	database_talk = {};
	// console.log("adding "+voices.length+" voices");
	for(i = 0; i < voices.length ; i++) {
		var v = voices[i];
		// add voice to the voice database
		var langCode = breakApartLangCode(v.lang);
		addToDatabase(database_talk, v, langCode[0], langCode[1]);
	}
	if(false) { // TEST talk database
		for(var k in database_langcodes) {
			var t = database_talk[k];
			if(t) {
				console.log(k+" : "+database_langcodes[k]);
				for(var d in t) {
					var voices = t[d];
					for(var i = 0; i < voices.length; ++i) {
						console.log("  "+d+" : "+((voices[i].localService)?"":"*")+voices[i].name);
					}
				}
			}
		}
		for(var k in database_talk) {
			var listen = database_listen[k];
			if(!listen) {
				console.log("woah, woah. I can talk "+k+", but I can't understand it...");
			} else {
				var dialects = database_talk[k];
				for(var d in dialects) {
					var listendialect = listen[d];
					if(!listendialect) {
						console.log("woah, woah. I can talk "+k+"-"+d+" ("+
							(database_talk[k][d][0].name)+"), but I can't understand it...");
					}
				}
			}
		}
	}
}

function GetDialectsFor(languageCode, talkOrListen = true) {
	var dialects = [];
	var dialectTable;
	if(talkOrListen) {
		dialectTable = database_talk[languageCode];
	} else {
		dialectTable = database_listen[languageCode];
		if(!dialectTable) {
			dialectTable = talk_to_listen_conversion[languageCode];
		}
	}
	if(dialectTable) {
		for(var k in dialectTable) {
			dialects.push(k);
		}
	}
	return dialects;
}
function GetVoicesFor(languageCode, dialect) {
	var dialectTable = database_talk[languageCode];
	if(dialectTable) {
		return dialectTable[dialect];
	}
	return null;
}
function GetUnderstoodDialectsCode(languageCode, dialectCode) {
	var code = null;
	var dialectTable = database_listen[languageCode];
	if(dialectTable) {
		code = dialectTable[dialectCode];
		if(code != null) {
			code = languageCode+"-"+dialectCode;
		}
	}
	if(code == null) {
		dialectTable = talk_to_listen_conversion[languageCode];
		if(dialectTable) {
			code = dialectTable[dialectCode];
		}
	}
	return code;
}
function GetAllUnderstoodDialectCodes(languageCode, dialectCodes = null) {
	if(!dialectCodes) {
		dialectCodes = GetDialectsFor(languageCode);
	}
	var results = [];
	for (var i = 0; i < dialectCodes.length; i++) {
		var code = GetUnderstoodDialectsCode(languageCode, dialectCodes[i]);
		if(code) {
			results.push(code);
		}
	}
	return results;
}

function refreshListenDatabase() {
	for(var langIndex = 0; langIndex < langs.length; ++langIndex) {
		var langGroup = langs[langIndex];
		var majorGroupName = langGroup[0];
		for(var subIndex = 1; subIndex < langGroup.length; ++subIndex) {
			var dialectentry = langGroup[subIndex];
			var fulllangcode = dialectentry[0];
			var dialectname = majorGroupName;
			if(dialectentry.length > 1) {
				dialectname = dialectentry[1];
			}
			var langCode = breakApartLangCode(fulllangcode);
			addToDatabase(database_listen, dialectname, langCode[0], langCode[1]);
			database_listoflangs.push(fulllangcode.toLowerCase());
			var fullLanguageName = database_langcodes[langCode[0]];
			if(!fullLanguageName) {
				database_langcodes[langCode[0]] = majorGroupName;
			}
		}
	}
	database_listoflangs.push("zh-cn");
	database_listoflangs.push("zh-tw");
	database_listoflangs.push("zh-hk");
};
refreshListenDatabase();

//console.log("---database_listen:\n"+debug_PrintDatabase(database_listen));
//console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
