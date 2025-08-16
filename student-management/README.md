#  EduManage Pro - Student Management System

A professional, responsive Student Management System developed for **Quorium Consulting** as part of their educational ERP/CRM development assignment.

##  Features

###  Dashboard
- **Real-time Statistics**: Total students, active/inactive counts, course distribution
- **Visual Analytics**: Interactive charts and progress bars
- **Recent Enrollments**: Latest student registrations with detailed information
- **System Status**: Live updates and operational indicators

### 👥 Student Management
- **Comprehensive Student Directory**: Complete student information with sorting capabilities
- **Advanced Search**: Search by name, email, course, or department
- **Sortable Columns**: Click any column header to sort data
- **Student Profiles**: Detailed view with contact information and academic details
- **Status Management**: Active/Inactive status with visual indicators

### ➕ Add Student
- **Multi-section Form**: Organized into Personal, Contact, and Academic sections
- **Form Validation**: Real-time validation with error messages
- **Auto-population**: Department automatically updates based on course selection
- **Success Feedback**: Visual confirmation when student is added successfully

###  Professional UI/UX
- **Modern Design**: Clean, professional interface with gradient accents
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Subtle transitions and hover effects
- **Accessibility**: Keyboard navigation and screen reader support
- **Loading States**: Professional loading indicators and skeleton screens

##  Technology Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS with custom animations
- **Build Tool**: Vite
- **Data Source**: DummyJSON API (https://dummyjson.com/users)
- **Icons**: Heroicons (SVG)
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

##  Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📱 Features Overview

### Dashboard Analytics
- **Total Students**: Real-time count with growth indicators
- **Active Students**: Percentage-based visualization with progress bars
- **Course Distribution**: Interactive charts showing enrollment by course
- **Department Statistics**: Color-coded department-wise student distribution
- **Recent Activity**: Latest student enrollments with timestamps

### Student Directory
- **Advanced Search**: Multi-field search functionality
- **Sortable Table**: Click column headers to sort by any field
- **Student Cards**: Visual student profiles with avatars
- **Contact Information**: Phone numbers and email addresses
- **Academic Details**: Course, department, and enrollment dates
- **Status Indicators**: Color-coded active/inactive badges

### Add Student Form
- **Personal Information**: Name, age with validation
- **Contact Details**: Email and phone with format validation
- **Academic Information**: Course selection with auto department mapping
- **Real-time Validation**: Instant feedback on form errors
- **Success Handling**: Loading states and confirmation messages

## 🎯 Assignment Requirements Met

### ✅ Core Features
- [x] **Dashboard** - Display total student count and welcome message
- [x] **Students List** - Searchable table with student details
- [x] **Add Student** - Form to add new student records

### ✅ Technical Requirements
- [x] **React Framework** - Modern React with hooks and functional components
- [x] **UI Framework** - Tailwind CSS with custom styling
- [x] **Data Source** - Integration with DummyJSON API
- [x] **Professional UI** - Clean, modern, and responsive design

### ✅ Enhanced Features
- [x] **Advanced Analytics** - Charts, progress bars, and statistics
- [x] **Sorting & Filtering** - Multi-column sorting and search
- [x] **Form Validation** - Comprehensive input validation
- [x] **Responsive Design** - Mobile-first approach
- [x] **Animations** - Smooth transitions and micro-interactions
- [x] **Professional Branding** - Quorium Consulting integration

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (#3B82F6 to #8B5CF6)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#EF4444)
- **Neutral**: Gray scale (#F9FAFB to #111827)

### Typography
- **Headings**: Bold, gradient text for main titles
- **Body**: Clean, readable font with proper hierarchy
- **Labels**: Medium weight for form labels and navigation

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Tables**: Clean design with hover states
- **Forms**: Organized sections with validation feedback

## 📊 Data Structure

### Student Object
```javascript
{
  studentId: number,
  name: string,
  email: string,
  phone: string,
  age: number,
  course: "B.Tech" | "B.Sc" | "MBA" | "MCA",
  department: string,
  status: "Active" | "Inactive",
  enrollmentDate: string
}
```

### API Integration
- **Source**: https://dummyjson.com/users
- **Transformation**: Converts user data to student format
- **Enhancement**: Adds course, department, and status information
- **Real-time**: Fetches data on component mount

## 🔧 Customization

### Adding New Courses
1. Update the course options in `AddStudent.jsx`
2. Modify the department mapping logic
3. Update the dashboard statistics calculation

### Styling Changes
- Modify `src/index.css` for custom animations
- Update Tailwind classes in components
- Customize color scheme in `tailwind.config.js`

### Adding Features
- Extend the student object structure
- Add new components in `src/components/`
- Update the main App component for new routes

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Vercel will auto-detect the Vite project
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder
3. Configure build settings if needed

### Other Platforms
The built files in `dist/` can be deployed to any static hosting service.

## 📈 Performance

- **Bundle Size**: Optimized with Vite
- **Loading Speed**: Fast initial load with lazy loading
- **Responsiveness**: Mobile-first design
- **Accessibility**: WCAG compliant components

## 🤝 Contributing

This project was developed as an assignment for Quorium Consulting. For any questions or improvements:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is developed for Quorium Consulting's educational ERP/CRM development assignment.

## 👨‍💻 Developer

**Assignment**: Frontend Development for Student Management System  
**Organization**: Quorium Consulting  
**Duration**: 1-day assignment (2 days provided)  
**Status**: ✅ Completed with enhanced features

---

*Built with ❤️ using React, Tailwind CSS, and modern web technologies*
