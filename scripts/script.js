
function initQuiz() {
   
    var quizForm = document.getElementById('quiz-form');
    if (!quizForm) {
        return;
    }
  
    quizForm.onsubmit = function(e) {
       
        var correctAnswers = {
            q1: 'b',
            q2: 'a',
            q3: 'b',
            q4: 'b',
            q5: 'a',
            q6: 'b',
            q7: 'b',
            q8: 'c',
            q9: 'b',
            q10: 'b'
        };
        var score = 0;
        var totalQuestions = 10;
        
       
        for (var i = 1; i <= totalQuestions; i++) {
            var questionName = 'q' + i;
            var radios = document.getElementsByName(questionName);
            
          
            for (var j = 0; j < radios.length; j++) {
                if (radios[j].checked) {
                    if (radios[j].value === correctAnswers[questionName]) {
                        score = score + 1;
                    }
                    break;
                }
            }
        }
      
        var resultDiv = document.getElementById('quiz-result');
        var percentage = Math.round((score / totalQuestions) * 100);
        
        var message = '';
        if (percentage >= 80) {
            message = 'Excellent ! 🎉';
        } else if (percentage >= 60) {
            message = 'Très bien ! 👍';
        } else if (percentage >= 40) {
            message = 'Pas mal ! 💪';
        } else {
            message = 'Continuez à apprendre ! 📚';
        }
        
        var htmlContent = '<h3>Votre résultat : ' + score + '/' + totalQuestions;
        htmlContent += ' (' + percentage + '%)</h3>';
        htmlContent += '<p>' + message + '</p>';
        
        resultDiv.innerHTML = htmlContent;
        resultDiv.style.display = 'block';
        
        return false;
    };
}


function initContactForm() {
    var contactForm = document.getElementById('contact-form');
    if (!contactForm) {
        return;
    }
    
    contactForm.onsubmit = function(e) {
        if (e.preventDefault) {
            e.preventDefault();
        } else {
            e.returnValue = false;
        }
        
        var name = document.getElementById('name').value;
        var email = document.getElementById('email').value;
        var message = document.getElementById('message').value;
        
       
        if (name.length < 3) {
            alert('Le nom doit contenir au moins 3 caractères');
            return false;
        }
        
        var atPosition = email.indexOf('@');
        var dotPosition = email.lastIndexOf('.');
        
        if (atPosition < 1 || dotPosition < atPosition + 2 || dotPosition + 2 >= email.length) {
            alert('Veuillez entrer un email valide');
            return false;
        }
        
    
        if (message.length < 10) {
            alert('Le message doit contenir au moins 10 caractères');
            return false;
        }
        
        alert('Message envoyé avec succès !');
        contactForm.reset();
        
        return false;
    };
}

window.onload = function() {
    initQuiz();
    initContactForm();
};