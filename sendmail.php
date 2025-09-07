<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
    <meta name="description" content="Example contact form">
    <meta name="keywords" content="VICOM-128, HTML Contact Form">
	<title>Contact Form</title>
    <link rel="shortcut icon" href="images/favicon.ico">
	<link rel="stylesheet" href="styles/contact.css">
</head>
<!-- Ian ormsby Assignment 1 - HTML/CSS Review 2/2/2025 --> 

<body>
	    <h1>Email Confirmation <a href="index.html"></a> </h1>
      <nav><a href="index.html"> Home</a> </nav>
<article>
      <fieldset>
        	<legend>Contact Information</legend>
    		<label for="first_name">First Name:</label>
			<input type="text" name="first_name" id="first_name" value="<?php echo $_REQUEST['first_name'] ?>" disabled><br>
			<label for="last_name">Last Name:</label>
			<input type="text" name="last_name" id="last_name" value="<?php echo $_REQUEST['last_name'] ?>" disabled><br>
        	<label for="email">Email Address:</label>
        	<input type="email" name="email" id="email" value="<?php echo $_REQUEST['email'] ?>" disabled><br>
        	<label for="verify">Verify Email:</label>
        	<input type="email" name="verify" id="verify" value="<?php echo $_REQUEST['email'] ?>" disabled><br>
			<label for="phone">Phone Number:</label>
			<input type="tel" name="phone" id="phone" value="<?php echo $_REQUEST['phone'] ?>" disabled><br>
			<label for="date">Today's  Date:</label>
			<input type="date" name="date" id="date" value="<?php echo $_REQUEST['date'] ?>" disabled><br>
	
		</fieldset>    <!--Collects the data from the form --> 
</article>
    <h2>
<?php
  if (isset($_REQUEST['email'])) { 
 
 
    $email = $_REQUEST['email']; 
    $phone = $_REQUEST['phone']; 
    $date = $_REQUEST['date']; 
    $name = $_REQUEST['first_name'] . " " .  $_REQUEST['last_name']; 
            
    $body  = "From: " . $name . "\n"; 
    $body .= "Email: " . $email . "\n"; 
    $body .= "Phone: " . $phone . "\n"; 
    $body .= "Date: " . $date . "\n"; 
    $headers = "From: " . $name . " <" . $email . "> \r\n"; 
    
  mail($email, $subject, $body, $headers); 
    
  //Labels the data from the form and converts it to a email to be sent to the adress
  echo  "<section> Thank you for contacting us!</section> ";
  }
  
  //Error checker
  else  { 
     echo "There has been an error!";
        }
?>

</h2>
</body>
</html>