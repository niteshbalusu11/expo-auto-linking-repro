import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";
import { createTable, getUsers, insertUser } from "./src/services";

interface User {
  id: number;
  name: string;
  age: number;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const setupDatabase = async () => {
      try {
        createTable();
        console.log("Table created successfully");

        // Clear existing data for a clean slate on each app start
        // In a real app, you might not want to do this
        insertUser("Alice", 30);
        insertUser("Bob", 25);
        console.log("Users inserted successfully");

        const result = getUsers();
        if (result && result.rows && result.rows) {
          setUsers(result.rows);
        }
      } catch (error) {
        console.error("Database setup failed:", error);
      }
    };

    setupDatabase();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Users</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.userContainer}>
            <Text>
              {item.name}, {item.age}
            </Text>
          </View>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  userContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});
