// string stuff ///////////////////////////////////////////////////////////////
/**
@param filename {string}
@param cb {function(error, responseText{string})}
*/
function String_FromFile(filename, cb) {
	if(!filename.startsWith("http") && !filename.startsWith("file")) {
		var path = window.location.href.substring(0, window.location.href.lastIndexOf("/")+1)
		filename = path+filename;
	}
	if(filename.startsWith("file")) {
		var errorString = "you can't "+filename+" from your local computer. this is a security feature of JavaScript";
		console.log(errorString)
		cb(errorString)
		return;
	}
	var client = new XMLHttpRequest();
	client.open('GET', filename);
	client.onreadystatechange = function() {
		if(client.readyState == 4) {
			if (client.status == 200) {
				cb(null, client.responseText);
				return;
			} else {
				// console.log(client.status+" "+client.readyState);
				cb(client.status);
			}
		}
	}
	try{ client.send(); } catch(e) {
		console.log(client+" failed. "+e)
		cb(e);
		return;
	}
}

/**
@param haystack {string} where to look for needles
@param needles {string[]} list of strings to look for
@param startIndex {number} where in the haystack to start looking
@param out_whichToken {number[]} essentially extra output, where element[0] is the index from needles of the needle that was found in haystack
@return where in the haystack the needle was found
*/
function findTheNextOfThese(haystack, needles, startIndex, out_whichToken) {
	var startLetters = "";
	for(var i = 0; i < needles.length; ++i) startLetters += needles[i][0];
	var index = 0, cursor = 0;
	for(var i = startIndex; i < haystack.length; ++i) {
		cursor = 0;
		do{
			index = startLetters.indexOf(haystack[i], cursor);
			if(index >= 0 && index < haystack.length
			&& haystack.length >= i+needles[index].length
			&& (needles[index].length == 1
			|| haystack.indexOf(needles[index], i) == i)){
                if(out_whichToken != null) out_whichToken[0] = index;
				return i;
			}
			cursor = index+1;
		}while(index >= 0);
	}
	return -1;
}

var tokenbreaks = [" ","\t","\n",".",",","\"","\'",":",";","!","?"];
/**
@param str {string}
@param delimiters {string[]} list of strings
@param includeDelimiters {boolean} if true, will append delimiters in the returned list
@return {string[]} a list of tokens, separated by delimiters, optionally including the delimiters
*/
function split(str, delimiters, includeDelimiters = true) {
	var tokens = [];
	var start = 0, end = -1;
	var token = null;
	var whichDelimiter = -1;
	while(str && start < str.length) {
		whichDelimiter = [-1];
		end = findTheNextOfThese(str, delimiters, start, whichDelimiter);
		if(end < 0) { end = str.length; }
		if(end-start > 0) {
			token = str.substring(start, end);
			tokens.push(token);
		}
		if(end >= 0 && end < str.length){
			end += delimiters[whichDelimiter[0]].length;
		}
		if(includeDelimiters && whichDelimiter[0] >= 0) { tokens.push(delimiters[whichDelimiter]); }
		start = end;
	}
	return tokens;
}

/**
@param str {string}
@param delimiters {string[]}
@return {string[]} a list of tokens, NOT including the delimiters
*/
function splitClean(str, delimiters) { return split(str, delimiters, false); }

function replaceAt(str, index, letter) {
	return str.substring(0, index) + letter + str.substring(index+1);
}
/**
@param text {string}
@param findSubstrings {string[]}
@param replaceSubstrings {string[]}
@return {string} text after replacing elements from find with elements from replace
*/
function replace(text, findSubstrings, replaceSubstrings) {
	if(!text)return text;
	var whichIgnorable = [-1];
	var cursor = 0, lastValidIndex = 0;
	var replaced = "";
	while(cursor >= 0) {
		var started = cursor;
		whichIgnorable[0] = -1;
		cursor = findTheNextOfThese(text, findSubstrings, started, whichIgnorable);
		if(cursor >= 0) {
			if(lastValidIndex != cursor) {
				replaced += text.substring(lastValidIndex, cursor);
			}
			cursor += findSubstrings[whichIgnorable[0]].length;
			if(replaceSubstrings != null && replaceSubstrings.length > 0) {
				var replaceIndex = whichIgnorable[0];
				if(replaceIndex >= replaceSubstrings.length)
					replaceIndex %= replaceSubstrings.length;
				replaced += replaceSubstrings[replaceIndex];
			}
			lastValidIndex = cursor;
		} else {
			if(lastValidIndex == 0) { replaced = text; }
			else { replaced += text.substring(lastValidIndex, text.length); }
		}
	}
	return replaced;
}

/**
@param text {string}
@param substringsToRemove {string[]}
@return {string} a copy of 'text' after instances of the strings in 'substringsToRemove' were removed
*/
function clean(text, substringsToRemove) { return replace(text, substringsToRemove, []); }
///////////////////////////////////////////////////////////////////////////////

var first_char = /\S/;
function capitalize(s) {
  return s.replace(first_char, function(m) { return m.toUpperCase(); });
}

var two_line = /\n\n/g;
var one_line = /\n/g;
function linebreak(s) {
  return s.replace(two_line, '<p></p>').replace(one_line, '<br>');
}
