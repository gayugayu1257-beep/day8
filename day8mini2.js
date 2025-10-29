function isPalindrome(text) {
  const cleaned = text.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

  const reversed = cleaned.split('').reverse().join('');

 
  if (cleaned === reversed) {
    console.log(`"${text}" is a Palindrome `);
  } else {
    console.log(`"${text}" is NOT a Palindrome `);
  }
}

isPalindrome("madam");
isPalindrome("racecar");
isPalindrome("hello");
isPalindrome("A man, a plan, a canal, Panama");
