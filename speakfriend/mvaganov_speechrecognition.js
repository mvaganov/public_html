
function mvaganov_speechrecognition(doOnResult, onerror, 
	nameOfOutputImage = "start_img",
	nameOfFinalSpan = "final_span",
	nameOfInterimSpan = "interim_span") {
		this.recognizing = false; // is speech recognition actively listening?
		this.ignore_onend = false; // should the current listened-to audio be ignored?
		this.start_timestamp = 0; // when recognition started
		var googroot = "https://www.google.com/intl/en/chrome/assets/common/images/content/";
		this.mic_gif =         googroot + "mic.gif";
		this.mic_slash_gif =   googroot + "mic-slash.gif";
		this.mic_animate_gif = googroot + "mic-animate.gif";
		this.m_outputImage = ById(nameOfOutputImage);
		this.m_final_span = document.getElementById(nameOfFinalSpan)
		this.m_interim_span = document.getElementById(nameOfInterimSpan)
		this.m_onerror_callback = onerror;	
		this.final_transcript = "";
		this.interim_transcript = "";
		this.doOnResult = doOnResult;
	
		if (!('webkitSpeechRecognition' in window)) {
			this.err('info_upgrade');
		}
	
		this.recognition = new webkitSpeechRecognition();
		this.recognition.continuous = true;
		this.recognition.interimResults = true;
	
		var self = this;
		this.recognition.onstart = function() {
			self.recognizing = true;
			self.err('info_speak_now');
			self.img(self.mic_animate_gif);
		};
	
		this.recognition.onerror = function(event) {
			if (event.error == 'no-speech') {
				self.img(self.mic_gif);
				self.err('info_no_speech');
				self.ignore_onend = true;
			}
			if (event.error == 'audio-capture') {
				self.img(self.mic_gif);
				self.err('info_no_microphone');
				self.ignore_onend = true;
			}
			if (event.error == 'not-allowed') {
				if (event.timeStamp - self.start_timestamp < 100) {
					self.err('info_blocked');
				} else {
					self.err('info_denied');
				}
				self.ignore_onend = true;
			}
		};
	
		this.recognition.onend = function() {
			self.recognizing = false;
			if (self.ignore_onend) {
				return;
			}
			self.img(self.mic_gif);
			if (!self.final_transcript) {
				self.err('info_start');
				return;
			}
			self.err('');
			if (window.getSelection) {
				window.getSelection().removeAllRanges();
				var range = document.createRange();
				range.selectNode(self.m_final_span);
				window.getSelection().addRange(range);
			}
		};
	
		this.recognition.onresult = function(event) {
			self.interim_transcript = '';
			if (typeof(event.results) == 'undefined') {
				self.recognition.onend = null;
				self.recognition.stop();
				self.err('info_upgrade');
				return;
			}
			var outputType = "interim";
			for (var i = event.resultIndex; i < event.results.length; ++i) {
				if (event.results[i].isFinal) {
					self.final_transcript += event.results[i][0].transcript;
					outputType = "final";
				} else {
					self.interim_transcript += event.results[i][0].transcript;
				}
			}
			self.final_transcript = capitalize(self.final_transcript);
			self.m_final_span.innerHTML = linebreak(self.final_transcript);
			self.m_interim_span.innerHTML = linebreak(self.interim_transcript);
			if(self.doOnResult) {
				// console.log(outputType);
				self.doOnResult();
			}
		};
	}
	mvaganov_speechrecognition.prototype.img = function(src) {
		if(this.m_outputImage) { this.m_outputImage.src = src; }
	}
	mvaganov_speechrecognition.prototype.err = function(message) {
		if(this.m_onerror_callback) { this.m_onerror_callback(message); }
	}
	mvaganov_speechrecognition.prototype.toggleRecognitionButtonHandler = function(event) {
		if (this.recognizing) {
			this.recognition.stop();
			return;
		}
		this.final_transcript = '';
		this.recognition.lang = GetSelectedListen();
		this.recognition.start();
		this.ignore_onend = false;
		this.m_final_span.innerHTML = '';
		this.m_interim_span.innerHTML = '';
		this.img(this.mic_slash_gif);
		this.err('info_allow');
		this.start_timestamp = event.timeStamp; // this.start_timestamp = Date.now();
	}
	