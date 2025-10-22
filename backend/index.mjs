import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { randomUUID } from "crypto";

const client = new DynamoDBClient({ region: "eu-north-1" });

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body);

    const item = {
      id:        { S: randomUUID() },
      site:      { S: body.site },
      username:  { S: body.username },
      password:  { S: body.password },
      createdAt: { S: new Date().toISOString() }
    };

    await client.send(
      new PutItemCommand({
        TableName: "Passwords",
        Item: item
      })
    );

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: "Saved", id: item.id.S })
    };
  } catch (err) {
    console.error("Lambda error:", err);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ error: err.message })
    };
  }
};
