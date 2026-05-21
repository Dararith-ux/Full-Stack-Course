const rejectMiddleName = (fullName) => {
    fullName = fullName.trim();
    const nameParts = fullName.split(' ');

    
}

const name = rejectMiddleName('John Michael Doe');
name.then(result => {
    console.log(result); // Should log 'Resolved - No middle name'
}).catch(error => {
    console.error(error); // Should log 'Rejected - Middle name detected'
});