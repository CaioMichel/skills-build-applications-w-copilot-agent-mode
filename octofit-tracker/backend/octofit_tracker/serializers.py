from bson import ObjectId
from rest_framework import serializers

from .models import Activity, Leaderboard, Team, User, Workout


class ObjectIdSerializerMixin:
    def to_representation(self, instance):
        data = super().to_representation(instance)
        for field_name, value in data.items():
            if isinstance(value, ObjectId):
                data[field_name] = str(value)
        return data


class TeamSerializer(ObjectIdSerializerMixin, serializers.ModelSerializer):
    class Meta:
        model = Team
        fields = '__all__'


class UserSerializer(ObjectIdSerializerMixin, serializers.ModelSerializer):
    class Meta:
        model = User
        fields = '__all__'


class ActivitySerializer(ObjectIdSerializerMixin, serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = '__all__'


class LeaderboardSerializer(ObjectIdSerializerMixin, serializers.ModelSerializer):
    class Meta:
        model = Leaderboard
        fields = '__all__'


class WorkoutSerializer(ObjectIdSerializerMixin, serializers.ModelSerializer):
    class Meta:
        model = Workout
        fields = '__all__'
