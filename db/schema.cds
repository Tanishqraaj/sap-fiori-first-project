namespace college;

entity Students
{
    key ID : Integer;
    NAME : String(20);
    Department : String(20);
    CGPA : Decimal(3,2);
    Email : String(25);
}