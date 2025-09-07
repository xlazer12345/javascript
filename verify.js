"use strict";
$(document).ready( () => {

    // move focus to first text box
    $("#email").focus();
    
    
    // the handler for the click event of the submit button
    $("#email_form").submit( event => {
        let isValid = true;
         // validate the first name entry
        const firstName = $("#first_name").val().trim();
        if (firstName == "") {
            $("#first_name").next().text("This field is required.");
            isValid = false;
        } else {
            $("#first_name").next().text("");
        }
        $("#first_name").val(firstName);
                    
        // validate the last name entry
        const lastName = $("#last_name").val().trim();
        if (lastName == "") {
            $("#last_name").next().text("This field is required.");
            isValid = false;
        } else {
            $("#last_name").next().text("");
        }
        $("#last_name").val(lastName);
            
        // validate the email entry with a regular expression
        const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}\b/;
        const email = $("#email").val().trim();
        if (email == "") { 
            $("#email").next().text("This field is required.");
            isValid = false;
        } else if ( !emailPattern.test(email) ) {
            $("#email").next().text("Must be a valid email address.");
            isValid = false;
        } else {
            $("#email").next().text("");
        }
        $("#email").val(email);
            
               // validate the email verification with a regular expression

               const verify = $("#verify").val().trim();
               if (verify == "") { 
                   $("#verify").next().text("This field is required.");
                   isValid = false; 
               } else if (verify !== email) { 
                   $("#verify").next().text("Must match first email entry.");
                   isValid = false;
               } else {
                   $("#verify").next().text("");
               }
               $("#verify").val(verify);
       
                    
        // validate message entry
        const message = $("#last_name").val().trim();
        if (message == "") {
            $("#message").next().text("This field is required.");
            isValid = false;
        } else {
            $("#message").next().text("");
        }
        $("#message").val(message);

        
                    
        // prevent the submission of the form if any entries are invalid 
        if (isValid == false) {
            event.preventDefault();                
        }
    });

});
