import { useState, useEffect } from 'react';
import { Personnel, departments, positions } from './personnel-data';
import { X } from 'lucide-react';

interface PersonnelFormProps {
  person: Personnel | null;
  onSave: (person: Personnel) => void;
  onCancel: () => void;
}

// Helper functions for date conversion
function formatDateToDDMMYYYY(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

function formatDateToYYYYMMDD(dateStr: string): string {
  if (!dateStr) return '';
  const [day, month, year] = dateStr.split('/');
  return `${year}-${month}-${day}`;
}

function isValidDateFormat(dateStr: string): boolean {
  const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  if (!regex.test(dateStr)) return false;
  
  const [, day, month, year] = dateStr.match(regex)!;
  const d = parseInt(day);
  const m = parseInt(month);
  const y = parseInt(year);
  
  if (m < 1 || m > 12) return false;
  if (d < 1 || d > 31) return false;
  if (y < 1900 || y > 2100) return false;
  
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function PersonnelForm({ person, onSave, onCancel }: PersonnelFormProps) {
  const [formData, setFormData] = useState<Partial<Personnel>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: departments[0],
    position: positions[0],
    employmentType: 'Full-Time',
    salary: 50000,
    hireDate: new Date().toISOString().split('T')[0],
    status: 'Active',
    officeLocation: ''
  });
  const [displayHireDate, setDisplayHireDate] = useState('');
  const [dateError, setDateError] = useState('');

  useEffect(() => {
    if (person) {
      setFormData(person);
      setDisplayHireDate(formatDateToDDMMYYYY(person.hireDate));
    } else {
      const today = new Date().toISOString().split('T')[0];
      setDisplayHireDate(formatDateToDDMMYYYY(today));
    }
  }, [person]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDisplayHireDate(value);
    
    if (value === '') {
      setDateError('');
      return;
    }
    
    if (isValidDateFormat(value)) {
      setFormData({ ...formData, hireDate: formatDateToYYYYMMDD(value) });
      setDateError('');
    } else {
      setDateError('Please use DD/MM/YYYY format');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isValidDateFormat(displayHireDate)) {
      setDateError('Please enter a valid date in DD/MM/YYYY format');
      return;
    }

    const newPerson: Personnel = {
      id: person?.id || `emp-${Date.now()}`,
      firstName: formData.firstName!,
      lastName: formData.lastName!,
      email: formData.email!,
      phone: formData.phone!,
      department: formData.department!,
      position: formData.position!,
      employmentType: formData.employmentType as Personnel['employmentType'],
      salary: formData.salary!,
      hireDate: formData.hireDate!,
      status: formData.status as Personnel['status'],
      officeLocation: formData.officeLocation!
    };

    onSave(newPerson);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-card border-2 border-primary rounded-lg max-w-3xl w-full max-h-[90vh] overflow-auto animate-slideUp">
        <div className="sticky top-0 bg-card border-b-2 border-primary p-6 flex items-center justify-between">
          <h2 className="text-4xl font-display">
            {person ? 'Edit Personnel' : 'Add New Personnel'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2">First Name *</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="John"
              />
            </div>

            <div>
              <label className="block mb-2">Last Name *</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Doe"
              />
            </div>

            <div>
              <label className="block mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="john.doe@university.edu"
              />
            </div>

            <div>
              <label className="block mb-2">Phone *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="(555) 123-4567"
              />
            </div>

            <div>
              <label className="block mb-2">Department *</label>
              <select
                required
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2">Position *</label>
              <select
                required
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {positions.map(pos => (
                  <option key={pos} value={pos}>{pos}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2">Employment Type *</label>
              <select
                required
                value={formData.employmentType}
                onChange={(e) => setFormData({ ...formData, employmentType: e.target.value as Personnel['employmentType'] })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
                <option value="Adjunct">Adjunct</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">Status *</label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Personnel['status'] })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">Salary *</label>
              <input
                type="number"
                required
                min="0"
                step="1000"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="50000"
              />
            </div>

            <div>
              <label className="block mb-2">Hire Date (DD/MM/YYYY) *</label>
              <input
                type="text"
                required
                value={displayHireDate}
                onChange={handleDateChange}
                className={`w-full px-4 py-3 bg-input-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring ${
                  dateError ? 'border-destructive' : 'border-border'
                }`}
                placeholder="15/04/2026"
              />
              {dateError && (
                <p className="text-destructive text-sm mt-1">{dateError}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2">Office Location *</label>
              <input
                type="text"
                required
                value={formData.officeLocation}
                onChange={(e) => setFormData({ ...formData, officeLocation: e.target.value })}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Building A, Room 123"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-8 pt-6 border-t border-border">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              {person ? 'Update Personnel' : 'Add Personnel'}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}