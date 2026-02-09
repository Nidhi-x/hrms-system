from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# In-memory storage with sample data
employees = [
    {
        'id': 1,
        'emp_id': '101',
        'name': 'John Doe',
        'email': 'john@example.com',
        'department': 'IT'
    },
    {
        'id': 2,
        'emp_id': '102',
        'name': 'Jane Smith',
        'email': 'jane@example.com',
        'department': 'HR'
    }
]
attendance = []
emp_id_counter = 3

@app.route('/api/employees/', methods=['GET', 'OPTIONS'])
def get_employees():
    if request.method == 'OPTIONS':
        return '', 200
    return jsonify(employees)

@app.route('/api/add_employee/', methods=['POST', 'OPTIONS'])
def add_employee():
    if request.method == 'OPTIONS':
        return '', 200
        
    global emp_id_counter
    data = request.json
    
    # Validation
    if not all(k in data for k in ['emp_id', 'name', 'email', 'department']):
        return jsonify({'error': 'All fields required'}), 400
    
    # Check duplicate
    if any(e['emp_id'] == data['emp_id'] for e in employees):
        return jsonify({'error': 'Employee ID already exists'}), 400
    
    employee = {
        'id': emp_id_counter,
        'emp_id': data['emp_id'],
        'name': data['name'],
        'email': data['email'],
        'department': data['department']
    }
    employees.append(employee)
    emp_id_counter += 1
    return jsonify({'msg': 'Employee added'}), 201

@app.route('/api/attendance/', methods=['POST', 'OPTIONS'])
def add_attendance():
    if request.method == 'OPTIONS':
        return '', 200
        
    data = request.json
    attendance.append({
        'emp_id': data['emp_id'],
        'date': data['date'],
        'status': data['status']
    })
    return jsonify({'msg': 'Attendance marked'})

@app.route('/api/attendance/<int:emp_id>/', methods=['GET', 'OPTIONS'])
def get_employee_attendance(emp_id):
    if request.method == 'OPTIONS':
        return '', 200
        
    emp_attendance = [a for a in attendance if a['emp_id'] == emp_id]
    return jsonify(emp_attendance)

@app.route('/api/delete_employee/<int:emp_id>/', methods=['DELETE', 'OPTIONS'])
def delete_employee(emp_id):
    if request.method == 'OPTIONS':
        return '', 200
        
    global employees
    employees = [e for e in employees if e['id'] != emp_id]
    return jsonify({'msg': 'Employee deleted'})

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'employees_count': len(employees)})

if __name__ == '__main__':
    app.run()
