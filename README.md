# Engineering Portfolio

A cloud-hosted engineering portfolio built to demonstrate end-to-end
infrastructure provisioning, automated deployments, and secure
application delivery on AWS.

![Status](https://img.shields.io/badge/Status-In_Development-2563EB?style=flat-square)
![Infrastructure](https://img.shields.io/badge/IaC-Terraform-844FBA?style=flat-square)
![Cloud](https://img.shields.io/badge/Cloud-AWS-FF9900?style=flat-square)

## Project Objectives

- Provision reproducible AWS infrastructure using Terraform.
- Automate application testing, builds, and deployments.
- Implement least-privilege access controls.
- Establish secure authentication between GitHub and AWS.
- Maintain documented architecture and operational procedures.
- Minimize recurring infrastructure costs.

## Technology Stack

| Component | Technology | Status |
|---|---|---|
| Frontend | React | Selected |
| Language | TypeScript | Selected |
| Build Tool | Vite | Selected |
| Infrastructure as Code | Terraform | Selected |
| Cloud Provider | AWS | Selected |
| Hosting | S3 and CloudFront | Proposed |
| CI/CD | GitHub Actions | Proposed |
| Authentication | GitHub OIDC and AWS IAM | Proposed |

## Proposed Architecture

```mermaid
flowchart LR
    A[Developer] --> B[GitHub]
    B --> C[GitHub Actions]
    C --> D[Build and Test]
    D --> E[Private S3 Bucket]
    F[Visitor] --> G[CloudFront]
    G --> E
    C --> H[Terraform]
    H --> I[AWS Infrastructure]
```

## Repository Structure

```text
engineering-portfolio/
├── .github/
│   └── workflows/
├── docs/
│   ├── architecture/
│   ├── decisions/
│   └── runbooks/
├── frontend/
├── infrastructure/
├── .gitignore
└── README.md
```

## Architecture Decisions

| ADR | Decision | Status |
|---|---|---|
| [001](docs/decisions/001-public-monorepo.md) | Public Monorepo Architecture | Accepted |

## Security Principles

- No hardcoded credentials or secrets.
- Least-privilege access to AWS resources.
- Terraform state excluded from version control.
- Short-lived credentials for automated deployments.
- Infrastructure changes reviewed before deployment.

## Development Roadmap

- [x] Establish local development environment
- [x] Configure Git and SSH authentication
- [x] Establish repository structure
- [x] Configure repository exclusion rules
- [ ] Initialize React and TypeScript application
- [ ] Develop responsive portfolio interface
- [ ] Provision AWS infrastructure
- [ ] Implement CI/CD workflows
- [ ] Configure monitoring and logging
- [ ] Complete production readiness review

## Cost Objectives

The project targets minimal recurring infrastructure costs with
a preferred monthly budget of $0–$15.

## Author

Emanuel Oceguera

[LinkedIn](https://www.linkedin.com/in/emanuel-oceguera/) |
[GitHub](https://github.com/emanueloceguera-dev)