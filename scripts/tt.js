const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('tts')
        .setDescription('Sends a text-to-speech message')
        .addStringOption(option => 
            option.setName('message')
                .setDescription('The text you want the bot to say')
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.SendTTSMessages),

    async execute(interaction) {
        const message = interaction.options.getString('message');
        await interaction.reply({ content: message, tts: true });
    }
}
