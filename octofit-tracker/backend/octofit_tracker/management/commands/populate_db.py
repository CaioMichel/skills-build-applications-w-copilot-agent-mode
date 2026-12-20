from django.core.management.base import BaseCommand

from octofit_tracker.models import Activity, Leaderboard, Team, User, Workout


class Command(BaseCommand):
    help = 'Populate the octofit_db database with test data'

    def handle(self, *args, **options):
        Leaderboard.objects.all().delete()
        Activity.objects.all().delete()
        Workout.objects.all().delete()
        User.objects.all().delete()
        Team.objects.all().delete()

        marvel = Team.objects.create(name='marvel')
        dc = Team.objects.create(name='dc')

        users = [
            User.objects.create(name='Iron Man', email='iron.man@example.com', team=marvel),
            User.objects.create(name='Captain America', email='captain.america@example.com', team=marvel),
            User.objects.create(name='Black Widow', email='black.widow@example.com', team=marvel),
            User.objects.create(name='Batman', email='batman@example.com', team=dc),
            User.objects.create(name='Wonder Woman', email='wonder.woman@example.com', team=dc),
            User.objects.create(name='Superman', email='superman@example.com', team=dc),
        ]

        activities = [
            ('Running', 45, 500),
            ('Strength training', 60, 450),
            ('Cycling', 40, 400),
            ('Swimming', 50, 550),
            ('Yoga', 35, 250),
            ('Boxing', 55, 600),
        ]
        for user, (activity_type, duration, calories) in zip(users, activities):
            Activity.objects.create(
                user=user,
                activity_type=activity_type,
                duration_minutes=duration,
                calories=calories,
            )

        for rank, (user, points) in enumerate([
            (users[0], 980),
            (users[3], 950),
            (users[1], 920),
            (users[4], 890),
            (users[2], 860),
            (users[5], 840),
        ], start=1):
            Leaderboard.objects.create(user=user, points=points, rank=rank)

        workouts = [
            ('Hero Circuit', 'Full-body circuit inspired by superhero training.', 'Advanced'),
            ('Arc Reactor Cardio', 'Interval cardio session with short recovery periods.', 'Intermediate'),
            ('Amazon Warrior Strength', 'Strength and conditioning focused on functional movement.', 'Advanced'),
            ('Gotham Night Run', 'Progressive run suitable for urban night training.', 'Intermediate'),
        ]
        for name, description, difficulty in workouts:
            Workout.objects.create(name=name, description=description, difficulty=difficulty)

        self.stdout.write(self.style.SUCCESS('Successfully populated octofit_db'))
