using college from 'C:\Users\tanis\Desktop\firstproject\db\schema.cds';

service StudentService {
    entity Students as projection on college.Students;
}
