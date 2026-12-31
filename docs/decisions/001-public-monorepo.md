# ADR-001 — Adopt a Public Monorepo

## Status

Accepted

## Context

The engineering portfolio requires frontend application code,
AWS infrastructure definitions, deployment automation, and
technical documentation.

The project is maintained by a single engineer and is intended
to demonstrate practical cloud engineering and DevOps skills.

The repository must support maintainability, reproducibility,
security, and public technical review.

## Decision

Maintain the application, infrastructure, CI/CD workflows,
and documentation within a single public GitHub repository.

Separate components using dedicated top-level directories.

- frontend/ — Application source code
- infrastructure/ — Terraform configurations
- .github/workflows/ — CI/CD automation
- docs/ — Architecture and operational documentation

## Alternatives Considered

### Multiple repositories

Separate repositories for application code, infrastructure,
and documentation.

Advantages:
- Independent repository permissions.
- Independent release management.
- Clear ownership boundaries.

Disadvantages:
- Additional administrative overhead.
- More complex cross-repository automation.
- Fragmented project documentation.

### Private monorepo

Maintain all components in a single private repository.

Advantages:
- Restricted source code visibility.
- Greater control over development exposure.

Disadvantages:
- Limits public review of engineering work.
- Reduces accessibility for prospective employers.

## Consequences

### Positive

- Centralized project management.
- Simplified documentation maintenance.
- Application and infrastructure changes can be reviewed together.
- Publicly accessible engineering implementation.
- Shared version history across project components.

### Negative

- Repository access permissions apply across components.
- CI/CD workflows require appropriate path-based filtering.
- Public visibility requires careful handling of sensitive information.

## Security Requirements

- Exclude credentials and sensitive configuration from version control.
- Store Terraform state outside the repository.
- Use least-privilege AWS permissions.
- Use temporary credentials for automated deployments.
- Review infrastructure changes before deployment.

## Review Criteria

Reevaluate this decision if the project requires independent
engineering teams, separate access controls, or independent
release management.