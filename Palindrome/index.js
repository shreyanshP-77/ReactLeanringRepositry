const input = document.getElementById("input");

function reverse(str){
    return str.split('').reverse().join('');
}
function check(){
    const value = input.value;
    const rev = reverse(value);
    if (value === rev){
        alert('Palindrome');
    }
    else{
        alert('Not');
    }

    input.value="";
}
