package auth

default allow = false

allow if{
    input.user.role == "admin"
}

allow if{
    input.user.role == "student"
}

allow if{
    input.user.role == "HOD"
}

allow if{
    input.user.role == "manager"
    input.resources == "reports"
    input.action == "read"
}
allow if{
    input.user.role == "manager"
    input.resources == "reports"
    input.action == "write"
}

# User -> read their own profile
allow if{
    input.user.role == "user"
    input.resources == "profile"
    input.action == "read"
    input.user.id == input.resource_owner_id
}