//Renders the listOfPeople array of objects
function BasicInfo(props) {
	return (
		<div className="people-list">
			{props.listOfPeople.map((person, index) => (
				<div className="card register" key={index}>
					<p>Name: {person.name}</p>
					<p>Sign Up Date: {person.signUpDate}</p>
					<p>Phone: {person.phone}</p>
					<p>Birth Date: {person.birthDate}</p>
				</div>
			))}
		</div>
	);
}

export default BasicInfo;
