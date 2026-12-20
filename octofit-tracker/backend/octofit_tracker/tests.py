from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase


class ApiRootTests(APITestCase):
    def test_home_redirects_to_api(self):
        response = self.client.get('/')

        self.assertEqual(response.status_code, 302)
        self.assertEqual(response['Location'], '/api/')

    def test_api_root_lists_collections(self):
        response = self.client.get('/api/')

        self.assertEqual(response.status_code, 200)
        for collection in ('teams', 'users', 'activities', 'leaderboard', 'workouts'):
            self.assertIn(collection, response.data)


class RouteTests(TestCase):
    def test_api_route_names_exist(self):
        for route_name in (
            'team-list',
            'user-list',
            'activity-list',
            'leaderboard-list',
            'workout-list',
        ):
            self.assertTrue(reverse(route_name))
