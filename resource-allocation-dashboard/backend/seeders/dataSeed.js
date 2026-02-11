const { Project, Team, Engineer, WorkCategory, ResourceAllocation } = require('../models');

const seedDatabase = async () => {
  try {
    console.log('Seeding database...');

    // 1. Create Work Categories
    const categories = await Promise.all([
      WorkCategory.create({
        name: 'Roadmap',
        description: 'Strategic roadmap features and enhancements',
        color_code: 'bg-indigo-600'
      }),
      WorkCategory.create({
        name: 'Technical Debt',
        description: 'Technical debt reduction and code refactoring',
        color_code: 'bg-purple-500'
      }),
      WorkCategory.create({
        name: 'Bug Fixes',
        description: 'Bug fixes and issue resolution',
        color_code: 'bg-amber-500'
      }),
      WorkCategory.create({
        name: 'Security & Compliance',
        description: 'Security improvements and compliance work',
        color_code: 'bg-teal-500'
      }),
      WorkCategory.create({
        name: 'Infrastructure',
        description: 'Infrastructure improvements and DevOps work',
        color_code: 'bg-green-500'
      })
    ]);

    console.log('✓ Created 5 work categories');

    // 2. Create Projects
    const projects = await Promise.all([
      Project.create({
        name: 'Enterprise Platform',
        description: 'Main enterprise platform development initiative',
        status: 'active',
        start_date: new Date('2024-01-01'),
        end_date: new Date('2025-12-31'),
        total_budget: 500000
      }),
      Project.create({
        name: 'Mobile App',
        description: 'Cross-platform mobile application',
        status: 'active',
        start_date: new Date('2024-03-01'),
        end_date: new Date('2025-10-31'),
        total_budget: 350000
      }),
      Project.create({
        name: 'Cloud Migration',
        description: 'Migration to cloud infrastructure',
        status: 'active',
        start_date: new Date('2024-06-01'),
        end_date: new Date('2025-08-31'),
        total_budget: 600000
      })
    ]);

    console.log('✓ Created 3 projects');

    // 3. Create Teams
    const teams = await Promise.all([
      Team.create({
        name: 'Frontend Team',
        project_id: projects[0].id,
        description: 'Frontend development team'
      }),
      Team.create({
        name: 'Backend Team',
        project_id: projects[0].id,
        description: 'Backend development team'
      }),
      Team.create({
        name: 'DevOps Team',
        project_id: projects[2].id,
        description: 'Cloud and DevOps team'
      })
    ]);

    console.log('✓ Created 3 teams');

    // 4. Create Engineers
    const engineers = await Promise.all([
      Engineer.create({
        name: 'Alice Johnson',
        email: 'alice.johnson@company.com',
        role: 'senior_engineer',
        location: 'New York',
        team_id: teams[0].id,
        hourly_rate: 150.00,
        fte_percentage: 100
      }),
      Engineer.create({
        name: 'Bob Smith',
        email: 'bob.smith@company.com',
        role: 'mid_level_engineer',
        location: 'San Francisco',
        team_id: teams[0].id,
        hourly_rate: 120.00,
        fte_percentage: 100
      }),
      Engineer.create({
        name: 'Carol White',
        email: 'carol.white@company.com',
        role: 'lead_engineer',
        location: 'Boston',
        team_id: teams[1].id,
        hourly_rate: 180.00,
        fte_percentage: 100
      }),
      Engineer.create({
        name: 'David Brown',
        email: 'david.brown@company.com',
        role: 'senior_engineer',
        location: 'Seattle',
        team_id: teams[1].id,
        hourly_rate: 155.00,
        fte_percentage: 100
      }),
      Engineer.create({
        name: 'Emma Garcia',
        email: 'emma.garcia@company.com',
        role: 'principal_engineer',
        location: 'Austin',
        team_id: teams[2].id,
        hourly_rate: 200.00,
        fte_percentage: 80
      }),
      Engineer.create({
        name: 'Frank Martinez',
        email: 'frank.martinez@company.com',
        role: 'mid_level_engineer',
        location: 'Portland',
        team_id: teams[2].id,
        hourly_rate: 125.00,
        fte_percentage: 100
      })
    ]);

    console.log('✓ Created 6 engineers');

    // 5. Create Resource Allocations for February 2025
    const allocationDate = new Date('2025-02-01');

    const allocations = [];

    // Enterprise Platform allocations
    allocations.push(
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[0].id,
        engineer_id: engineers[0].id, // Alice
        work_category_id: categories[0].id, // Roadmap
        allocation_date: allocationDate,
        fte_allocated: 0.7,
        hours_allocated: 112,
        allocation_percentage: 70
      }),
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[0].id,
        engineer_id: engineers[0].id, // Alice
        work_category_id: categories[1].id, // Tech Debt
        allocation_date: allocationDate,
        fte_allocated: 0.3,
        hours_allocated: 48,
        allocation_percentage: 30
      }),
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[0].id,
        engineer_id: engineers[1].id, // Bob
        work_category_id: categories[0].id, // Roadmap
        allocation_date: allocationDate,
        fte_allocated: 0.8,
        hours_allocated: 128,
        allocation_percentage: 80
      }),
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[0].id,
        engineer_id: engineers[1].id, // Bob
        work_category_id: categories[2].id, // Bug Fixes
        allocation_date: allocationDate,
        fte_allocated: 0.2,
        hours_allocated: 32,
        allocation_percentage: 20
      })
    );

    // Backend allocations
    allocations.push(
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[1].id,
        engineer_id: engineers[2].id, // Carol
        work_category_id: categories[0].id, // Roadmap
        allocation_date: allocationDate,
        fte_allocated: 0.6,
        hours_allocated: 96,
        allocation_percentage: 60
      }),
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[1].id,
        engineer_id: engineers[2].id, // Carol
        work_category_id: categories[1].id, // Tech Debt
        allocation_date: allocationDate,
        fte_allocated: 0.4,
        hours_allocated: 64,
        allocation_percentage: 40
      }),
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[1].id,
        engineer_id: engineers[3].id, // David
        work_category_id: categories[0].id, // Roadmap
        allocation_date: allocationDate,
        fte_allocated: 0.75,
        hours_allocated: 120,
        allocation_percentage: 75
      }),
      ResourceAllocation.create({
        project_id: projects[0].id,
        team_id: teams[1].id,
        engineer_id: engineers[3].id, // David
        work_category_id: categories[3].id, // Security
        allocation_date: allocationDate,
        fte_allocated: 0.25,
        hours_allocated: 40,
        allocation_percentage: 25
      })
    );

    // Cloud Migration allocations
    allocations.push(
      ResourceAllocation.create({
        project_id: projects[2].id,
        team_id: teams[2].id,
        engineer_id: engineers[4].id, // Emma
        work_category_id: categories[4].id, // Infrastructure
        allocation_date: allocationDate,
        fte_allocated: 0.6,
        hours_allocated: 96,
        allocation_percentage: 75 // She's at 80% total
      }),
      ResourceAllocation.create({
        project_id: projects[2].id,
        team_id: teams[2].id,
        engineer_id: engineers[5].id, // Frank
        work_category_id: categories[4].id, // Infrastructure
        allocation_date: allocationDate,
        fte_allocated: 0.9,
        hours_allocated: 144,
        allocation_percentage: 90
      }),
      ResourceAllocation.create({
        project_id: projects[2].id,
        team_id: teams[2].id,
        engineer_id: engineers[5].id, // Frank
        work_category_id: categories[2].id, // Bug Fixes
        allocation_date: allocationDate,
        fte_allocated: 0.1,
        hours_allocated: 16,
        allocation_percentage: 10
      })
    );

    await Promise.all(allocations);
    console.log('✓ Created 11 resource allocations');

    console.log('\n✅ Database seeded successfully with sample data!');
    console.log('\nSummary:');
    console.log('- 5 Work Categories');
    console.log('- 3 Projects');
    console.log('- 3 Teams');
    console.log('- 6 Engineers');
    console.log('- 11 Resource Allocations');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

module.exports = { seedDatabase };
