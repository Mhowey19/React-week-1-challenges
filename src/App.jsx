import React from 'react';
import './App.css';
import BasicInfo from './BasicInfo';

class App extends React.Component {
	constructor(props) {
		super(props);

		this.state = {
			listOfPeople: [
				{
					name: 'Michael',
					signUpDate: '1/1/2025',
					phone: '980-402-1234',
					birthDate: '03/03/2006',
				},
				{
					name: 'James',
					signUpDate: '2/2/2022',
					phone: '123-123-1234',
					birthDate: '03/4/2002',
				},
			],
			newPerson: {
				name: '',
				signUpDate: '',
				phone: '',
				birthDate: '',
			},
		};
	}

	// handle input changes
	handleChange = (e) => {
		const { name, value } = e.target;
		this.setState({
			newPerson: { ...this.state.newPerson, [name]: value },
		});
	};

	// handle form submit
	handleSubmit = (e) => {
		e.preventDefault();
		this.setState({
			listOfPeople: [...this.state.listOfPeople, this.state.newPerson],
			//Used to change clear the form
			newPerson: {
				name: '',
				signUpDate: '',
				phone: '',
				birthDate: '',
			},
		});
	};

	render() {
		return (
			<div>
				<h1>Add a New Person</h1>
				<form onSubmit={this.handleSubmit} className="card">
					<input
						type="text"
						name="name"
						placeholder="Name"
						value={this.state.newPerson.name}
						onChange={this.handleChange}
						className="card-element"
					/>
					<input
						type="text"
						name="signUpDate"
						placeholder="Sign Up Date"
						value={this.state.newPerson.signUpDate}
						onChange={this.handleChange}
						className="card-element"
					/>
					<input
						type="text"
						name="phone"
						placeholder="Phone"
						value={this.state.newPerson.phone}
						onChange={this.handleChange}
						className="card-element"
					/>
					<input
						type="text"
						name="birthDate"
						placeholder="Birth Date"
						value={this.state.newPerson.birthDate}
						onChange={this.handleChange}
						className="card-element"
					/>
					<button type="submit">Submit</button>
				</form>

				<h2>Current People</h2>
				<div className="register-container">
					<BasicInfo listOfPeople={this.state.listOfPeople} />
				</div>
			</div>
		);
	}
}

export default App;
